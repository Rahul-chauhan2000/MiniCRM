import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const LeadContext = createContext();

export const LeadProvider = ({ children }) => {
  const [leads, setLeads] = useState([]);

  // Load leads from AsyncStorage on app start
  useEffect(() => {
    const loadLeads = async () => {
      try {
        const storedLeads = await AsyncStorage.getItem('leads');
        if (storedLeads) {
          setLeads(JSON.parse(storedLeads));
        }
      } catch (e) {
        console.error("Failed to load leads", e);
      }
    };
    loadLeads();
  }, []);

  // Save leads to AsyncStorage whenever they change
  useEffect(() => {
    const saveLeads = async () => {
      try {
        await AsyncStorage.setItem('leads', JSON.stringify(leads));
      } catch (e) {
        console.error("Failed to save leads", e);
      }
    };
    saveLeads();
  }, [leads]);

  const addLead = (lead) => {
    setLeads((prevLeads) => [...prevLeads, lead]);
  };

  const editLead = (updatedLead) => {
    setLeads((prevLeads) => prevLeads.map((lead) => 
      lead.id === updatedLead.id ? updatedLead : lead
    ));
  };

  const deleteLead = (id) => {
    setLeads((prevLeads) => prevLeads.filter((lead) => lead.id !== id));
  };

  return (
    <LeadContext.Provider value={{ leads, addLead, editLead, deleteLead }}>
      {children}
    </LeadContext.Provider>
  );
};
