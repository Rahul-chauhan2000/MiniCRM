import React, { useState, useContext, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { LeadContext } from '../context/LeadContext';
import Input from '../components/Input';
import Button from '../components/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';

const EditLeadScreen = ({ route, navigation }) => {
  const { leadId } = route.params;
  const { leads, editLead } = useContext(LeadContext);
  
  const leadToEdit = leads.find(l => l.id === leadId);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('');
  
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (leadToEdit) {
      setName(leadToEdit.name);
      setEmail(leadToEdit.email);
      setPhone(leadToEdit.phone);
      setCourse(leadToEdit.course);
    }
  }, [leadToEdit]);

  const validate = () => {
    let valid = true;
    let newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
      valid = false;
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
      valid = false;
    }

    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
      valid = false;
    } else if (phone.length < 10) {
      newErrors.phone = 'Phone number must be at least 10 digits';
      valid = false;
    }

    if (!course.trim()) {
      newErrors.course = 'Course/Interest is required';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = () => {
    if (validate()) {
      const updatedLead = {
        id: leadId,
        name,
        email,
        phone,
        course,
      };
      
      editLead(updatedLead);
      Alert.alert('Success', 'Lead updated successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    }
  };

  if (!leadToEdit) return null;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Input 
              label="Student Name"
              placeholder="Enter name"
              value={name}
              onChangeText={setName}
              error={errors.name}
            />
            
            <Input 
              label="Email Address"
              placeholder="Enter email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              error={errors.email}
            />
            
            <Input 
              label="Phone Number"
              placeholder="Enter phone number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              error={errors.phone}
            />
            
            <Input 
              label="Course / Interest"
              placeholder="e.g. React Native, Python"
              value={course}
              onChangeText={setCourse}
              error={errors.course}
            />

            <Button 
              title="Update Lead" 
              onPress={handleSubmit} 
              style={styles.submitButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  submitButton: {
    marginTop: 10,
  },
});

export default EditLeadScreen;
