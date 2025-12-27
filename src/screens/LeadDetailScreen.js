import React, { useContext } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, Platform } from 'react-native';
import { LeadContext } from '../context/LeadContext';
import Button from '../components/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';

const LeadDetailScreen = ({ route, navigation }) => {
  const { leadId } = route.params;
  const { leads, deleteLead } = useContext(LeadContext);

  const lead = leads.find(l => l.id === leadId);

  if (!lead) {
    return (
      <View style={styles.center}>
        <Text>Lead not found</Text>
      </View>
    );
  }

  const handleDelete = () => {
    if (Platform.OS === 'web') {
      if (window.confirm("Are you sure you want to delete this lead?")) {
        deleteLead(leadId);
        navigation.goBack();
      }
    } else {
      Alert.alert(
        "Delete Lead",
        "Are you sure you want to delete this lead?",
        [
          { text: "Cancel", style: "cancel" },
          { 
            text: "Delete", 
            style: "destructive",
            onPress: () => {
              deleteLead(leadId);
              navigation.goBack();
            }
          }
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.card}>
            <View style={styles.header}>
              <Text style={styles.avatarText}>{lead.name.charAt(0).toUpperCase()}</Text>
            </View>
            <Text style={styles.name}>{lead.name}</Text>
            <Text style={styles.course}>{lead.course}</Text>
            
            <View style={styles.divider} />
            
            <View style={styles.infoRow}>
              <Text style={styles.label}>Email:</Text>
              <Text style={styles.value}>{lead.email}</Text>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.label}>Phone:</Text>
              <Text style={styles.value}>{lead.phone}</Text>
            </View>
          </View>

          <Button 
            title="Edit Lead" 
            onPress={() => navigation.navigate('EditLead', { leadId: lead.id })} 
            color={COLORS.secondary}
            style={styles.editButton}
          />

          <Button 
            title="Delete Lead" 
            onPress={handleDelete} 
            color={COLORS.danger}
            style={styles.deleteButton}
          />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 20,
  },
  header: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 4,
  },
  avatarText: {
    fontSize: 36,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 5,
  },
  course: {
    fontSize: 18,
    color: COLORS.secondary,
    marginBottom: 20,
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: '#E5E7EB',
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 15,
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4B5563',
  },
  value: {
    fontSize: 16,
    color: COLORS.text,
  },
  deleteButton: {
    width: '100%',
  },
  editButton: {
    width: '100%',
    marginBottom: 10,
  },
});

export default LeadDetailScreen;
