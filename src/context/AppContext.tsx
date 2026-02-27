import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { CartItem, Order, ChatSession, Equipment, ViewType, UserProfile, PortalType } from '../types';
import { db, auth } from '../lib/firebase';
import { collection, addDoc, onSnapshot, query, orderBy, updateDoc, doc, arrayUnion, setDoc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged, User, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';

interface AppContextType {
  user: User | null;
  userProfile: UserProfile | null;
  cart: CartItem[];
  orders: Order[];
  chats: ChatSession[];
  addToCart: (equipment: Equipment, type: 'buy' | 'rent') => void;
  removeFromCart: (itemId: string) => void;
  checkout: () => void;
  startChat: (participantName: string, participantAvatar: string, listingId?: string, isRequest?: boolean) => void;
  sendMessage: (sessionId: string, text: string) => void;
  updateChatStatus: (sessionId: string, status: 'accepted' | 'declined') => void;
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  signIn: (email: string, pass: string) => Promise<void>;
  signUp: (email: string, pass: string, profile: Partial<UserProfile>) => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => Promise<void>;
  logout: () => Promise<void>;
  clearCart: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [chats, setChats] = useState<ChatSession[]>([]);
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const profileDoc = await getDoc(doc(db, 'users', u.uid));
        if (profileDoc.exists()) {
          setUserProfile(profileDoc.data() as UserProfile);
        }
      } else {
        setUserProfile(null);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync Orders from Firestore
  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }
    const q = query(collection(db, 'users', user.uid, 'orders'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
      setOrders(ordersData);
    });
    return () => unsubscribe();
  }, [user]);

  // Sync Chats from Firestore
  useEffect(() => {
    if (!user) {
      setChats([]);
      return;
    }
    const q = query(collection(db, 'users', user.uid, 'chats'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const chatsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ChatSession));
      setChats(chatsData);
    });
    return () => unsubscribe();
  }, [user]);

  const addToCart = (equipment: Equipment, type: 'buy' | 'rent') => {
    const newItem: CartItem = {
      id: Math.random().toString(36).substr(2, 9),
      equipmentId: equipment.id,
      name: equipment.name,
      price: type === 'buy' ? equipment.price : (equipment.rentOption?.price || 0),
      image: equipment.images[0],
      type,
      rentType: equipment.rentOption?.type,
      rentDuration: 1,
    };
    setCart([...cart, newItem]);
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const checkout = async () => {
    if (cart.length === 0) return;
    
    const orderData = {
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price, 0),
      date: new Date().toLocaleDateString(),
      status: 'pending',
    };

    if (user) {
      try {
        await addDoc(collection(db, 'users', user.uid, 'orders'), orderData);
      } catch (error) {
        console.error("Error adding order: ", error);
      }
    } else {
      // Fallback for non-logged in users (local only)
      const newOrder: Order = {
        id: `ORD-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
        ...orderData as any
      };
      setOrders([newOrder, ...orders]);
    }

    setCart([]);
    setIsCartOpen(false);
    setCurrentView('orders');
  };

  const startChat = async (participantName: string, participantAvatar: string, listingId?: string, isRequest?: boolean) => {
    const existingChat = chats.find(c => c.participantName === participantName && c.listingId === listingId);
    if (existingChat) {
      setCurrentView('chat');
      return;
    }

    const chatData: Omit<ChatSession, 'id'> = {
      participantName,
      participantAvatar,
      lastMessage: isRequest ? 'Sent a request' : 'Started a conversation',
      messages: [],
      listingId,
      isRequest,
      requestStatus: isRequest ? 'pending' : undefined
    };

    if (user) {
      try {
        await addDoc(collection(db, 'users', user.uid, 'chats'), chatData);
      } catch (error) {
        console.error("Error starting chat: ", error);
      }
    } else {
      const newChat: ChatSession = {
        id: Math.random().toString(36).substr(2, 9),
        ...chatData
      };
      setChats([newChat, ...chats]);
    }
    
    setCurrentView('chat');
  };

  const sendMessage = async (sessionId: string, text: string) => {
    const newMessage = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: 'me',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    if (user) {
      try {
        const chatRef = doc(db, 'users', user.uid, 'chats', sessionId);
        await updateDoc(chatRef, {
          messages: arrayUnion(newMessage),
          lastMessage: text
        });
      } catch (error) {
        console.error("Error sending message: ", error);
      }
    } else {
      setChats(chats.map(chat => {
        if (chat.id === sessionId) {
          return {
            ...chat,
            lastMessage: text,
            messages: [...chat.messages, newMessage],
          };
        }
        return chat;
      }));
    }
  };

  const updateChatStatus = async (sessionId: string, status: 'accepted' | 'declined') => {
    if (user) {
      try {
        const chatRef = doc(db, 'users', user.uid, 'chats', sessionId);
        await updateDoc(chatRef, {
          requestStatus: status,
          lastMessage: `Request ${status}`
        });
      } catch (error) {
        console.error("Error updating chat status: ", error);
      }
    } else {
      setChats(chats.map(chat => {
        if (chat.id === sessionId) {
          return {
            ...chat,
            requestStatus: status,
            lastMessage: `Request ${status}`
          };
        }
        return chat;
      }));
    }
  };

  const signIn = async (email: string, pass: string) => {
    await signInWithEmailAndPassword(auth, email, pass);
  };

  const signUp = async (email: string, pass: string, profile: Partial<UserProfile>) => {
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    const userProfileData: UserProfile = {
      uid: cred.user.uid,
      email,
      role: profile.role || null,
      ...profile
    };
    await setDoc(doc(db, 'users', cred.user.uid), userProfileData);
    setUserProfile(userProfileData);
  };

  const updateProfile = async (profile: Partial<UserProfile>) => {
    if (!user) return;
    const userRef = doc(db, 'users', user.uid);
    await updateDoc(userRef, profile as any);
    setUserProfile(prev => prev ? { ...prev, ...profile } : null);
  };

  const logout = async () => {
    await signOut(auth);
    setCurrentView('home');
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <AppContext.Provider value={{
      user, userProfile, cart, orders, chats, addToCart, removeFromCart, checkout,
      startChat, sendMessage, updateChatStatus, currentView, setCurrentView,
      isCartOpen, setIsCartOpen, signIn, signUp, updateProfile, logout, clearCart
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
