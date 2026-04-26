import React, { useState, useCallback } from 'react';
import {
  View,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import Colors from '../utils/Colors';
import { getAllStudents, Student } from '../utils/db';
import { showAlert } from '../utils/helpers';
import { MainStackParamList } from '../navigation/types';

const ViewStudentsScreen: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const navigation = useNavigation<NativeStackNavigationProp<MainStackParamList>>();

  useFocusEffect(
    useCallback(() => {
      getAllStudents()
        .then(setStudents)
        .catch(e => showAlert('Error', e.message));
    }, []),
  );

  const renderItem = ({ item }: { item: Student }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('StudentDetail', { studentId: item.id })}
      activeOpacity={0.85}>
      <Image
        source={{ uri: `file://${item.photo}` }}
        style={styles.avatar}
      />
      <View style={styles.info}>
        <AppText bold size={16} color={Colors.primary}>{item.name}</AppText>
        <AppText size={13} color={Colors.text}>
          {item.class ? `${item.class}th Std - ${item.section}` : '—'}
          {item.schoolName ? `  /  ${item.schoolName}` : ''}
        </AppText>
      </View>
      <View style={styles.arrowBtn}>
        <AppText size={18} color={Colors.white}>→</AppText>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.accent} />
      <View style={styles.header}>
        <AppText bold size={20} color={Colors.white}>View Data</AppText>
      </View>
      <FlatList
        data={students}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <AppText size={48}>🎓</AppText>
            <AppText size={15} color={Colors.text} style={styles.emptyText}>
              No students yet.
            </AppText>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.white },
  header: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  list: { padding: 16, flexGrow: 1 },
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
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 80 },
  emptyText: { marginTop: 12 },
});

export default ViewStudentsScreen;
