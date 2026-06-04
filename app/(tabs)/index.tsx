import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [progress, setProgress] = useState(0);
  const [isImporting, setIsImporting] = useState(false);
  const [status, setStatus] = useState('Siap untuk memulai');

  const animatedProgress = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(animatedProgress, {
      toValue: progress,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  useEffect(() => {
    if (isImporting) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          })
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isImporting]);

  const handleImportExcel = async () => {
    setIsImporting(true);
    setProgress(0);

    // Tahap 1: Simulasi membaca file
    setStatus('Membaca struktur file Excel...');
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Tahap 2: Simulasi validasi data
    setStatus('Memvalidasi format kolom & tipe data...');
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Tahap 3: Simulasi menyimpan data dalam jumlah besar (ribuan baris)
    const totalRows = 5000;
    const batchSize = 500;

    for (let processed = 0; processed < totalRows; processed += batchSize) {
      // Simulasi proses async mengirim data ke server/database
      await new Promise(resolve => setTimeout(resolve, 400));

      const currentBatch = Math.min(batchSize, totalRows - processed);
      const currentProgress = Math.floor(((processed + currentBatch) / totalRows) * 100);

      setProgress(currentProgress);
      setStatus(`Menyimpan ke database server... (Progress ${currentProgress}%)`);
    }

    // Tahap 4: Finishing
    setStatus('Menyiapkan laporan hasil import...');
    await new Promise(resolve => setTimeout(resolve, 1000));

    setStatus('Selesai! Data siap digunakan.');
    setIsImporting(false);
  };

  const progressWidth = animatedProgress.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%']
  });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1e3c72', '#2a5298']}
        style={StyleSheet.absoluteFillObject}
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconWrapper}>
            <Ionicons name="document-text" size={40} color="#fff" />
          </View>
          <Text style={styles.title}>Import Data Hub</Text>
          <Text style={styles.subtitle}>Sinkronisasi data jutaan baris tanpa hambatan</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Status Operasi</Text>

          <View style={styles.statusBox}>
            <Ionicons
              name={isImporting ? "sync-circle" : progress === 100 ? "checkmark-circle" : "information-circle"}
              size={24}
              color={isImporting ? "#3498db" : progress === 100 ? "#2ecc71" : "#7f8c8d"}
            />
            <Text style={[styles.statusText, isImporting && styles.statusTextActive]}>
              {status}
            </Text>
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Selesai</Text>
              <Text style={styles.progressValue}>{progress}%</Text>
            </View>
            <View style={styles.progressBarBackground}>
              <Animated.View style={[styles.progressBarFill, { width: progressWidth }]}>
                <LinearGradient
                  colors={['#00c6ff', '#0072ff']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={StyleSheet.absoluteFillObject}
                />
              </Animated.View>
            </View>
          </View>

          <Animated.View style={{ transform: [{ scale: pulseAnim }], marginTop: 30 }}>
            <TouchableOpacity
              style={[styles.button, isImporting && styles.buttonDisabled]}
              onPress={handleImportExcel}
              disabled={isImporting}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={isImporting ? ['#bdc3c7', '#95a5a6'] : ['#f12711', '#f5af19']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradientButton}
              >
                <Ionicons name={isImporting ? "hourglass-outline" : "cloud-upload-outline"} size={22} color="#fff" />
                <Text style={styles.buttonText}>
                  {isImporting ? "Proses Berjalan..." : "Mulai Import Data"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 1,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 16,
  },
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  statusText: {
    marginLeft: 12,
    fontSize: 14,
    color: '#34495e',
    fontWeight: '500',
    flex: 1,
  },
  statusTextActive: {
    color: '#2980b9',
  },
  progressContainer: {
    marginBottom: 10,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '600',
  },
  progressValue: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '800',
  },
  progressBarBackground: {
    height: 12,
    backgroundColor: '#ecf0f1',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 6,
    overflow: 'hidden',
  },
  button: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#f12711',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonDisabled: {
    shadowOpacity: 0,
    elevation: 0,
  },
  gradientButton: {
    flexDirection: 'row',
    paddingVertical: 18,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});
