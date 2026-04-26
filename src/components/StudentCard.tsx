import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Colors from '../utils/Colors';
import AppText from './AppText';
import { Student } from '../utils/db';

interface StudentCardProps {
  student: Student;
  onPress?: () => void;
}

const StudentCard: React.FC<StudentCardProps> = ({ student, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
    <Image source={{ uri: `file://${student.photo}` }} style={styles.avatar} />
    <View style={styles.info}>
      <AppText bold size={16} color={Colors.primary}>{student.name}</AppText>
      <AppText size={13} color={Colors.text}>
        {student.class ? `${student.class}th Std - ${student.section}` : '—'}
        {student.schoolName ? `  /  ${student.schoolName}` : ''}
      </AppText>
    </View>
    <View style={styles.arrowBtn}>
      <AppText size={18} color={Colors.white}>→</AppText>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: Colors.accent,
    backgroundColor: Colors.border,
  },
  info: { flex: 1, marginLeft: 14 },
  arrowBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default StudentCard;
