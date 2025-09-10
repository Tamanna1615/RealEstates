import React, { useEffect, useState, useRef } from 'react';
import {
  Box, IconButton, TextField, Typography, Button, Paper, Stack,
  List, ListItemButton, ListItemText, CircularProgress, Chip
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';

const ROLES = {
  ADMIN: 'admin',
  CUSTOMER: 'customer',
};

const useChat = (property, user) => {
  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState({});
  const [activeConversation, setActiveConversation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!property || !user) return;
    setLoading(true);
    setTimeout(() => {
      try {
        const allNegotiations = JSON.parse(localStorage.getItem('negotiations')) || {};
        const propertyNegotiations = allNegotiations[property.id] || {};

        if (user.role === ROLES.CUSTOMER) {
          const customerMessages = propertyNegotiations[user.email] || [];
          setMessages(customerMessages);
        } else if (user.role === ROLES.ADMIN) {
          setConversations(propertyNegotiations);
          const firstCustomer = Object.keys(propertyNegotiations)[0];
          if (firstCustomer) {
            setActiveConversation(firstCustomer);
            setMessages(propertyNegotiations[firstCustomer]);
          } else {
            setMessages([]);
          }
        }
      } catch (error) {
        console.error("Failed to parse negotiations from localStorage:", error);
        localStorage.setItem('negotiations', '{}');
      }
      setLoading(false);
    }, 300);
  }, [property, user]);

  const selectConversation = (customerEmail) => {
    setActiveConversation(customerEmail);
    setMessages(conversations[customerEmail] || []);
  };

  const sendMessage = (text) => {
    if (!text.trim() || !property || !user) return;

    const from = user.role;
    const recipientEmail = user.role === ROLES.ADMIN ? activeConversation : user.email;

    if (!recipientEmail) {
        alert('Please select a conversation to reply to.');
        return;
    }

    const newMessage = {
      text: text.trim(),
      from,
      createdAt: new Date().toISOString(),
      propertyTitle: property.title, 
    };

    try {
      const allNegotiations = JSON.parse(localStorage.getItem('negotiations')) || {};
      if (!allNegotiations[property.id]) allNegotiations[property.id] = {};
      if (!allNegotiations[property.id][recipientEmail]) allNegotiations[property.id][recipientEmail] = [];

      allNegotiations[property.id][recipientEmail].push(newMessage);
      localStorage.setItem('negotiations', JSON.stringify(allNegotiations));

      setMessages(prevMessages => [...prevMessages, newMessage]);
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return {
    loading,
    messages,
    sendMessage,
    conversations,
    activeConversation,
    selectConversation,
  };
};

const MessageItem = ({ message, currentUserRole }) => {
  const isSentByUser = message.from === currentUserRole;
  return (
    <Stack
      direction="column"
      alignItems={isSentByUser ? 'flex-end' : 'flex-start'}
      sx={{ mb: 1.5 }}
    >
      <Paper
        elevation={1}
        sx={{
          p: 1.5,
          borderRadius: 4,
          borderTopLeftRadius: isSentByUser ? 4 : 1,
          borderTopRightRadius: isSentByUser ? 1 : 4,
          bgcolor: isSentByUser ? 'primary.main' : 'grey.200',
          color: isSentByUser ? 'primary.contrastText' : 'text.primary',
          maxWidth: '80%',
        }}
      >
        <Typography variant="body2">{message.text}</Typography>
      </Paper>
      <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5 }}>
        {format(new Date(message.createdAt), 'MMM d, h:mm a')}
      </Typography>
    </Stack>
  );
};

const MessageList = ({ messages, userRole, loading }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (messages.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
            {userRole === ROLES.CUSTOMER ? "Start the negotiation by sending a message or an offer." : "No messages in this conversation yet."}
        </Typography>
      </Box>
    );
  }

  return (
    <Box ref={scrollRef} sx={{ flex: 1, overflowY: 'auto', p: 2 }}>
      {messages.map((msg, index) => (
        <MessageItem key={index} message={msg} currentUserRole={userRole} />
      ))}
    </Box>
  );
};

const ChatInput = ({ onSend }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  return (
    <Stack direction="row" spacing={1} sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
      <TextField
        size="small"
        placeholder="Type an offer or message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        fullWidth
        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        autoComplete="off"
      />
      <IconButton onClick={handleSend} color="primary" disabled={!text.trim()}>
        <SendIcon />
      </IconButton>
    </Stack>
  );
};

const ChatWindow = ({ property, onClose }) => {
    const { user } = useAuth();
    const {
        loading,
        messages,
        sendMessage,
        conversations,
        activeConversation,
        selectConversation,
    } = useChat(property, user);

    const conversationList = Object.keys(conversations);

    return (
        <Paper
            elevation={8}
            sx={{
                position: 'fixed',
                bottom: 20,
                right: 20,
                width: { xs: '90vw', sm: 380 },
                height: { xs: '80vh', sm: 550 },
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 4,
                zIndex: 1300,
                overflow: 'hidden'
            }}
        >
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'grey.100' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                        <Typography variant="subtitle1" fontWeight="bold">Negotiation</Typography>
                        <Typography variant="body2" color="text.secondary" noWrap>
                            {property.title}
                        </Typography>
                    </Box>
                    <IconButton onClick={onClose}><CloseIcon /></IconButton>
                </Stack>
            </Box>

            {user.role === ROLES.ADMIN && (
                <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', p: 1, overflowX: 'auto', bgcolor: 'grey.50' }}>
                    <Stack direction="row" spacing={1}>
                        {conversationList.length > 0 ? conversationList.map(email => (
                            <Chip
                                key={email}
                                label={email}
                                onClick={() => selectConversation(email)}
                                color={activeConversation === email ? 'primary' : 'default'}
                                size="small"
                            />
                        )) : (
                            <Typography variant="caption" sx={{px:1, py:0.5}}>No active conversations.</Typography>
                        )}
                    </Stack>
                </Box>
            )}

            <MessageList messages={messages} userRole={user.role} loading={loading} />

            <ChatInput onSend={sendMessage} />
        </Paper>
    );
};


export default function ChatBox() {
  const [open, setOpen] = useState(false);
  const [property, setProperty] = useState(null);

  useEffect(() => {
    const openChatHandler = (event) => {
      setProperty(event.detail);
      setOpen(true);
    };
    window.addEventListener('openChat', openChatHandler);
    return () => window.removeEventListener('openChat', openChatHandler);
  }, []);

  if (!open || !property) {
    return null;
  }

  return <ChatWindow property={property} onClose={() => setOpen(false)} />;
}