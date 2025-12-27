import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/colors';

const LeadCard = ({ lead, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.name}>{lead.name}</Text>
        <Text style={styles.course}>{lead.course}</Text>
      </View>
      <Text style={styles.detail}>{lead.email}</Text>
      <Text style={styles.detail}>{lead.phone}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  course: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: '600',
  },
  detail: {
    fontSize: 16,
    color: '#4B5563', // Gray-600 for better readability
    marginTop: 4,
  },
});

export default LeadCard;
