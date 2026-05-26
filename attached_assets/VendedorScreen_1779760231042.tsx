import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  Alert,
  Animated,
  FlatList,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppContext } from '../context/AppContext';
import { STANDS } from '../data/mockData';

// ─── Paleta ───────────────────────────────────────────────────────────────────
const C = {
  bg: '#1A0F00',
  card: '#2C1A00',
  card2: '#3D2400',
  gold: '#C8860A',
  goldLight: '#E8A830',
  green: '#2E5016',
  text: '#F5EDD8',
  muted: '#A89070',
  danger: '#8B2000',
  success: '#2E7016',
};

// ─── Tipos locales ─────────────────────────────────────────────────────────────
interface TransaccionLocal {
  id: string;
  cedulaCliente: string;
  nombreCliente: string;
  monto: number;
  puntos: number;
  selloOtorgado: boolean;
  hora: string;
  fecha: string;
}

// ─── Mock de transacciones previas del stand ───────────────────────────────────
const TRANS_MOCK: TransaccionLocal[] = [
  {
    id: 'T001',
    cedulaCliente: '1234567890',
    nombreCliente: 'María Rodríguez',
    monto: 85000,
    puntos: 85,
    selloOtorgado: true,
    hora: '10:32',
    fecha: 'Hoy',
  },
  {
    id: 'T002',
    cedulaCliente: '9876543210',
    nombreCliente: 'Carlos Pérez',
    monto: 45000,
    puntos: 45,
    selloOtorgado: false,
    hora: '11:15',
    fecha: 'Hoy',
  },
  {
    id: 'T003',
    cedulaCliente: '5551234567',
    nombreCliente: 'Luisa Gómez',
    monto: 120000,
    puntos: 120,
    selloOtorgado: true,
    hora: '09:48',
    fecha: 'Hoy',
  },
];

// ─── Componente PIN ────────────────────────────────────────────────────────────
function PinScreen({ onSuccess }: { onSuccess: () => void }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -6, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const handleDigit = (d: string) => {
    if (pin.length >= 4) return;
    const next = pin + d;
    setPin(next);
    setError(false);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === '2025') {
          onSuccess();
        } else {
          setError(true);
          shake();
          setTimeout(() => setPin(''), 700);
        }
      }, 200);
    }
  };

  const handleDel = () => setPin(p => p.slice(0, -1));

  const digits = ['1','2','3','4','5','6','7','8','9','','0','⌫'];

  return (
    <SafeAreaView style={styles.pinContainer}>
      <View style={styles.pinHeader}>
        <Text style={styles.pinLogo}>☕</Text>
        <Text style={styles.pinTitle}>ACCESO VENDEDOR</Text>
        <Text style={styles.pinSub}>Ingresa tu PIN de stand</Text>
      </View>

      <Animated.View style={[styles.pinDotsRow, { transform: [{ translateX: shakeAnim }] }]}>
        {[0,1,2,3].map(i => (
          <View
            key={i}
            style={[
              styles.pinDot,
              i < pin.length && styles.pinDotFilled,
              error && styles.pinDotError,
            ]}
          />
        ))}
      </Animated.View>

      {error && <Text style={styles.pinError}>PIN incorrecto. Intenta de nuevo.</Text>}

      <View style={styles.pinGrid}>
        {digits.map((d, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.pinKey, d === '' && { opacity: 0 }]}
            onPress={() => d === '⌫' ? handleDel() : d && handleDigit(d)}
            disabled={d === ''}
          >
            <Text style={styles.pinKeyText}>{d}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.pinHint}>PIN de demostración: 2025</Text>
    </SafeAreaView>
  );
}

// ─── Scanner simulado ──────────────────────────────────────────────────────────
function ScannerModal({
  visible,
  onClose,
  onScan,
}: {
  visible: boolean;
  onClose: () => void;
  onScan: (cedula: string) => void;
}) {
  const scanAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!visible) return;
    const scan = Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, { toValue: 1, duration: 1800, useNativeDriver: true }),
        Animated.timing(scanAnim, { toValue: 0, duration: 1800, useNativeDriver: true }),
      ])
    );
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.05, duration: 900, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    );
    scan.start();
    pulse.start();
    return () => { scan.stop(); pulse.stop(); };
  }, [visible]);

  const scanY = scanAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 200] });

  const CLIENTES_DEMO = [
    { cedula: '1234567890', nombre: 'María Rodríguez' },
    { cedula: '9876543210', nombre: 'Carlos Pérez' },
    { cedula: '5551234567', nombre: 'Luisa Gómez' },
    { cedula: '1110987654', nombre: 'Andrés Torres' },
  ];

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.scannerContainer}>
          <View style={styles.scannerHeader}>
            <Text style={styles.scannerTitle}>ESCANEAR QR</Text>
            <TouchableOpacity onPress={onClose} style={styles.scannerCloseBtn}>
              <Text style={styles.scannerCloseText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Visor cámara simulado */}
          <Animated.View style={[styles.scannerViewfinder, { transform: [{ scale: pulseAnim }] }]}>
            <View style={styles.scannerCornerTL} />
            <View style={styles.scannerCornerTR} />
            <View style={styles.scannerCornerBL} />
            <View style={styles.scannerCornerBR} />
            <Animated.View
              style={[styles.scanLine, { transform: [{ translateY: scanY }] }]}
            />
            <Text style={styles.scannerQRIcon}>⬛</Text>
          </Animated.View>

          <Text style={styles.scannerInstructions}>
            Apunta la cámara al QR del Pasaporte del visitante
          </Text>

          {/* Demo: botones de clientes */}
          <Text style={styles.scannerDemoLabel}>— Simular escaneo —</Text>
          <ScrollView style={{ maxHeight: 180 }} showsVerticalScrollIndicator={false}>
            {CLIENTES_DEMO.map(c => (
              <TouchableOpacity
                key={c.cedula}
                style={styles.scannerDemoBtn}
                onPress={() => onScan(c.cedula)}
              >
                <Text style={styles.scannerDemoBtnIcon}>📱</Text>
                <View>
                  <Text style={styles.scannerDemoBtnName}>{c.nombre}</Text>
                  <Text style={styles.scannerDemoBtnCed}>CC {c.cedula}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// ─── Modal registro de compra ──────────────────────────────────────────────────
function RegistroModal({
  visible,
  cedula,
  onClose,
  onConfirm,
}: {
  visible: boolean;
  cedula: string;
  onClose: () => void;
  onConfirm: (monto: number) => void;
}) {
  const [monto, setMonto] = useState('');
  const [loading, setLoading] = useState(false);

  // Datos mock del cliente según cédula
  const clientesMock: Record<string, { nombre: string; nivel: string; puntos: number }> = {
    '1234567890': { nombre: 'María Rodríguez', nivel: 'Barista', puntos: 320 },
    '9876543210': { nombre: 'Carlos Pérez', nivel: 'Catador', puntos: 150 },
    '5551234567': { nombre: 'Luisa Gómez', nivel: 'Exportador', puntos: 870 },
    '1110987654': { nombre: 'Andrés Torres', nivel: 'Semillero', puntos: 40 },
  };

  const cliente = clientesMock[cedula] ?? { nombre: 'Visitante', nivel: 'Semillero', puntos: 0 };
  const montoNum = parseInt(monto.replace(/\D/g, ''), 10) || 0;
  const puntosGanados = Math.floor(montoNum / 1000);
  const selloOtorgado = montoNum >= 50000;

  const formatCOP = (n: number) =>
    n > 0 ? `$${n.toLocaleString('es-CO')}` : '$0';

  const handleConfirm = async () => {
    if (montoNum < 1000) {
      Alert.alert('Monto inválido', 'Ingresa un monto mayor a $1.000');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    onConfirm(montoNum);
    setMonto('');
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.regContainer}>
          {/* Header cliente */}
          <View style={styles.regClientHeader}>
            <View style={styles.regAvatar}>
              <Text style={styles.regAvatarText}>{cliente.nombre[0]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.regClientName}>{cliente.nombre}</Text>
              <Text style={styles.regClientCed}>CC {cedula}</Text>
              <View style={styles.regNivelBadge}>
                <Text style={styles.regNivelText}>☕ {cliente.nivel}</Text>
              </View>
            </View>
            <View style={styles.regPuntosBox}>
              <Text style={styles.regPuntosNum}>{cliente.puntos}</Text>
              <Text style={styles.regPuntosLabel}>puntos</Text>
            </View>
          </View>

          {/* Input monto */}
          <Text style={styles.regFieldLabel}>VALOR DE LA COMPRA</Text>
          <View style={styles.regInputRow}>
            <Text style={styles.regCurrencySymbol}>$</Text>
            <TextInput
              style={styles.regInput}
              value={monto}
              onChangeText={v => setMonto(v.replace(/\D/g, ''))}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor={C.muted}
              maxLength={9}
            />
            <Text style={styles.regCOPLabel}>COP</Text>
          </View>

          {/* Preview beneficios */}
          <View style={styles.regPreviewCard}>
            <Text style={styles.regPreviewTitle}>BENEFICIOS QUE RECIBIRÁ</Text>
            <View style={styles.regPreviewRow}>
              <Text style={styles.regPreviewIcon}>⭐</Text>
              <Text style={styles.regPreviewLabel}>Puntos ganados</Text>
              <Text style={[styles.regPreviewVal, { color: C.goldLight }]}>
                +{puntosGanados} pts
              </Text>
            </View>
            <View style={styles.regPreviewRow}>
              <Text style={styles.regPreviewIcon}>🔵</Text>
              <Text style={styles.regPreviewLabel}>Sello de municipio</Text>
              <Text
                style={[
                  styles.regPreviewVal,
                  { color: selloOtorgado ? '#4CAF50' : C.muted },
                ]}
              >
                {selloOtorgado ? '✓ SÍ' : `Falta ${formatCOP(50000 - montoNum)}`}
              </Text>
            </View>
            <View style={styles.regPreviewRow}>
              <Text style={styles.regPreviewIcon}>💰</Text>
              <Text style={styles.regPreviewLabel}>Total compra</Text>
              <Text style={[styles.regPreviewVal, { color: C.text }]}>
                {formatCOP(montoNum)}
              </Text>
            </View>
          </View>

          {selloOtorgado && (
            <View style={styles.sellobanner}>
              <Text style={styles.sellobannerText}>🎉 ¡Se otorgará sello de municipio!</Text>
            </View>
          )}

          {/* Acciones */}
          <View style={styles.regActions}>
            <TouchableOpacity style={styles.regCancelBtn} onPress={onClose}>
              <Text style={styles.regCancelText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.regConfirmBtn, loading && { opacity: 0.7 }]}
              onPress={handleConfirm}
              disabled={loading}
            >
              <Text style={styles.regConfirmText}>
                {loading ? 'Registrando...' : 'Confirmar compra'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

// ─── Modal éxito ───────────────────────────────────────────────────────────────
function SuccessModal({
  visible,
  data,
  onClose,
}: {
  visible: boolean;
  data: { nombre: string; monto: number; puntos: number; sello: boolean } | null;
  onClose: () => void;
}) {
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }).start();
    } else {
      scaleAnim.setValue(0);
    }
  }, [visible]);

  if (!data) return null;

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={styles.modalOverlay}>
        <Animated.View style={[styles.successBox, { transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.successTitle}>¡COMPRA REGISTRADA!</Text>
          <Text style={styles.successCliente}>{data.nombre}</Text>
          <View style={styles.successStats}>
            <View style={styles.successStat}>
              <Text style={styles.successStatNum}>
                ${data.monto.toLocaleString('es-CO')}
              </Text>
              <Text style={styles.successStatLabel}>Compra</Text>
            </View>
            <View style={styles.successStatDivider} />
            <View style={styles.successStat}>
              <Text style={[styles.successStatNum, { color: C.goldLight }]}>
                +{data.puntos}
              </Text>
              <Text style={styles.successStatLabel}>Puntos</Text>
            </View>
            {data.sello && (
              <>
                <View style={styles.successStatDivider} />
                <View style={styles.successStat}>
                  <Text style={styles.successStatNum}>🔵</Text>
                  <Text style={styles.successStatLabel}>Sello</Text>
                </View>
              </>
            )}
          </View>
          <TouchableOpacity style={styles.successBtn} onPress={onClose}>
            <Text style={styles.successBtnText}>Nueva venta</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

// ─── VendedorScreen principal ──────────────────────────────────────────────────
export default function VendedorScreen() {
  const { state } = useAppContext();
  const [autenticado, setAutenticado] = useState(false);
  const [standId, setStandId] = useState<string | null>(null);
  const [scannerVisible, setScannerVisible] = useState(false);
  const [cedulaEscaneada, setCedulaEscaneada] = useState<string | null>(null);
  const [registroVisible, setRegistroVisible] = useState(false);
  const [successData, setSuccessData] = useState<{
    nombre: string; monto: number; puntos: number; sello: boolean;
  } | null>(null);
  const [successVisible, setSuccessVisible] = useState(false);
  const [transacciones, setTransacciones] = useState<TransaccionLocal[]>(TRANS_MOCK);

  // Stats del turno
  const ventasTurno = transacciones.filter(t => t.fecha === 'Hoy').length;
  const totalTurno = transacciones
    .filter(t => t.fecha === 'Hoy')
    .reduce((s, t) => s + t.monto, 0);
  const sellosTurno = transacciones.filter(t => t.fecha === 'Hoy' && t.selloOtorgado).length;

  const stand = standId ? STANDS.find(s => s.id === standId) : null;

  // ── Selección de stand ────────────────────────────────────────────────────────
  if (!autenticado) {
    return <PinScreen onSuccess={() => setAutenticado(true)} />;
  }

  if (!standId) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.standSelectHeader}>
          <Text style={styles.standSelectLogo}>☕</Text>
          <Text style={styles.standSelectTitle}>SELECCIONA TU STAND</Text>
          <Text style={styles.standSelectSub}>Elige el stand que vas a operar hoy</Text>
        </View>
        <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
          {STANDS.map(s => (
            <TouchableOpacity
              key={s.id}
              style={styles.standCard}
              onPress={() => setStandId(s.id)}
            >
              <View style={styles.standCardLeft}>
                <Text style={styles.standCardNum}>#{s.numero ?? s.id.replace('S', '')}</Text>
                <View>
                  <Text style={styles.standCardName}>{s.nombre}</Text>
                  <Text style={styles.standCardMun}>{s.municipio}</Text>
                </View>
              </View>
              <Text style={styles.standCardArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ── Dashboard principal ───────────────────────────────────────────────────────
  const handleScan = (cedula: string) => {
    setScannerVisible(false);
    setCedulaEscaneada(cedula);
    setTimeout(() => setRegistroVisible(true), 300);
  };

  const clientesMock: Record<string, string> = {
    '1234567890': 'María Rodríguez',
    '9876543210': 'Carlos Pérez',
    '5551234567': 'Luisa Gómez',
    '1110987654': 'Andrés Torres',
  };

  const handleConfirmarCompra = (monto: number) => {
    if (!cedulaEscaneada) return;
    const nombre = clientesMock[cedulaEscaneada] ?? 'Visitante';
    const puntos = Math.floor(monto / 1000);
    const sello = monto >= 50000;
    const nueva: TransaccionLocal = {
      id: `T${Date.now()}`,
      cedulaCliente: cedulaEscaneada,
      nombreCliente: nombre,
      monto,
      puntos,
      selloOtorgado: sello,
      hora: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
      fecha: 'Hoy',
    };
    setTransacciones(prev => [nueva, ...prev]);
    setRegistroVisible(false);
    setSuccessData({ nombre, monto, puntos, sello });
    setSuccessVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setStandId(null)} style={styles.headerBack}>
          <Text style={styles.headerBackText}>‹</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerRole}>MODO VENDEDOR</Text>
          <Text style={styles.headerStand}>{stand?.nombre ?? 'Stand'}</Text>
        </View>
        <View style={styles.headerMunBadge}>
          <Text style={styles.headerMunText}>{stand?.municipio ?? ''}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stats del turno */}
        <View style={styles.statsRow}>
          <View style={[styles.statBox, { flex: 1.3 }]}>
            <Text style={styles.statNum}>${totalTurno.toLocaleString('es-CO')}</Text>
            <Text style={styles.statLabel}>VENTAS HOY</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{ventasTurno}</Text>
            <Text style={styles.statLabel}>CLIENTES</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statNum, { color: '#4CAF50' }]}>{sellosTurno}</Text>
            <Text style={styles.statLabel}>SELLOS</Text>
          </View>
        </View>

        {/* Botón escanear QR — acción principal */}
        <View style={styles.scanSection}>
          <TouchableOpacity
            style={styles.scanBtn}
            onPress={() => setScannerVisible(true)}
            activeOpacity={0.85}
          >
            <Text style={styles.scanBtnIcon}>📷</Text>
            <Text style={styles.scanBtnTitle}>ESCANEAR QR DEL CLIENTE</Text>
            <Text style={styles.scanBtnSub}>Toca para abrir la cámara</Text>
          </TouchableOpacity>
        </View>

        {/* Info del stand */}
        {stand && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>MI STAND</Text>
            <View style={styles.standInfoCard}>
              <View style={styles.standInfoRow}>
                <Text style={styles.standInfoIcon}>📍</Text>
                <Text style={styles.standInfoText}>
                  {stand.ubicacion ?? 'Pabellón principal'}
                </Text>
              </View>
              <View style={styles.standInfoRow}>
                <Text style={styles.standInfoIcon}>☕</Text>
                <Text style={styles.standInfoText}>
                  {stand.descripcion ?? 'Café especial de origen'}
                </Text>
              </View>
              <View style={styles.standInfoRow}>
                <Text style={styles.standInfoIcon}>💰</Text>
                <Text style={styles.standInfoText}>
                  Sello desde $50.000 · 1 pto por cada $1.000
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Historial de transacciones */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>HISTORIAL DEL TURNO</Text>
            <Text style={styles.sectionCount}>{transacciones.length} registros</Text>
          </View>

          {transacciones.map(t => (
            <View key={t.id} style={styles.transCard}>
              <View style={styles.transAvatarBox}>
                <Text style={styles.transAvatarText}>{t.nombreCliente[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.transNombre}>{t.nombreCliente}</Text>
                <Text style={styles.transCed}>CC {t.cedulaCliente}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.transMonto}>
                  ${t.monto.toLocaleString('es-CO')}
                </Text>
                <View style={styles.transMetaRow}>
                  <Text style={styles.transHora}>{t.hora}</Text>
                  {t.selloOtorgado && (
                    <View style={styles.transSelloBadge}>
                      <Text style={styles.transSelloText}>🔵 SELLO</Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.transPuntos, { color: C.goldLight }]}>
                  +{t.puntos} pts
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>

      {/* Modales */}
      <ScannerModal
        visible={scannerVisible}
        onClose={() => setScannerVisible(false)}
        onScan={handleScan}
      />
      {cedulaEscaneada && (
        <RegistroModal
          visible={registroVisible}
          cedula={cedulaEscaneada}
          onClose={() => setRegistroVisible(false)}
          onConfirm={handleConfirmarCompra}
        />
      )}
      <SuccessModal
        visible={successVisible}
        data={successData}
        onClose={() => setSuccessVisible(false)}
      />
    </SafeAreaView>
  );
}

// ─── Estilos ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },

  // ── PIN ────────────────────────────────────────────────────────────────────
  pinContainer: {
    flex: 1,
    backgroundColor: C.bg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  pinHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  pinLogo: {
    fontSize: 52,
    marginBottom: 12,
  },
  pinTitle: {
    color: C.gold,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 4,
    textAlign: 'center',
  },
  pinSub: {
    color: C.muted,
    fontSize: 13,
    marginTop: 6,
    letterSpacing: 1,
  },
  pinDotsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  pinDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: C.gold + '80',
    backgroundColor: 'transparent',
  },
  pinDotFilled: {
    backgroundColor: C.gold,
    borderColor: C.gold,
  },
  pinDotError: {
    borderColor: '#FF4444',
    backgroundColor: '#FF4444',
  },
  pinError: {
    color: '#FF6666',
    fontSize: 12,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  pinGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 240,
    gap: 12,
    marginTop: 16,
    justifyContent: 'center',
  },
  pinKey: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: C.card2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: C.gold + '30',
  },
  pinKeyText: {
    color: C.text,
    fontSize: 22,
    fontWeight: '600',
  },
  pinHint: {
    color: C.muted,
    fontSize: 11,
    marginTop: 28,
    letterSpacing: 0.5,
  },

  // ── Selección de stand ────────────────────────────────────────────────────
  standSelectHeader: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
  },
  standSelectLogo: {
    fontSize: 42,
    marginBottom: 10,
  },
  standSelectTitle: {
    color: C.gold,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 3,
  },
  standSelectSub: {
    color: C.muted,
    fontSize: 13,
    marginTop: 6,
  },
  standCard: {
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.gold + '25',
  },
  standCardLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  standCardNum: {
    color: C.gold,
    fontSize: 18,
    fontWeight: '800',
    width: 40,
  },
  standCardName: {
    color: C.text,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  standCardMun: {
    color: C.muted,
    fontSize: 12,
    marginTop: 2,
  },
  standCardArrow: {
    color: C.gold,
    fontSize: 28,
    fontWeight: '300',
  },

  // ── Header dashboard ──────────────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: C.gold + '20',
    backgroundColor: C.card,
  },
  headerBack: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  headerBackText: {
    color: C.gold,
    fontSize: 28,
    lineHeight: 30,
  },
  headerRole: {
    color: C.gold,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
  },
  headerStand: {
    color: C.text,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  headerMunBadge: {
    backgroundColor: C.gold + '20',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: C.gold + '40',
  },
  headerMunText: {
    color: C.goldLight,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },

  // ── Stats del turno ───────────────────────────────────────────────────────
  statsRow: {
    flexDirection: 'row',
    margin: 16,
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: C.card,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.gold + '20',
  },
  statNum: {
    color: C.gold,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  statLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginTop: 3,
    textAlign: 'center',
  },

  // ── Scanner ────────────────────────────────────────────────────────────────
  scanSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  scanBtn: {
    backgroundColor: C.gold,
    borderRadius: 18,
    paddingVertical: 24,
    alignItems: 'center',
    shadowColor: C.gold,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  scanBtnIcon: {
    fontSize: 36,
    marginBottom: 6,
  },
  scanBtnTitle: {
    color: '#1A0F00',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
  },
  scanBtnSub: {
    color: '#1A0F00' + 'AA',
    fontSize: 12,
    marginTop: 4,
  },

  // ── Sección genérica ───────────────────────────────────────────────────────
  section: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    color: C.gold,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2.5,
    marginBottom: 12,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionCount: {
    color: C.muted,
    fontSize: 11,
  },

  // ── Stand info ─────────────────────────────────────────────────────────────
  standInfoCard: {
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: C.gold + '20',
  },
  standInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  standInfoIcon: {
    fontSize: 18,
    width: 28,
    textAlign: 'center',
  },
  standInfoText: {
    color: C.muted,
    fontSize: 13,
    flex: 1,
    lineHeight: 18,
  },

  // ── Transacciones ──────────────────────────────────────────────────────────
  transCard: {
    backgroundColor: C.card,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: C.gold + '18',
  },
  transAvatarBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: C.card2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: C.gold + '40',
  },
  transAvatarText: {
    color: C.gold,
    fontSize: 16,
    fontWeight: '800',
  },
  transNombre: {
    color: C.text,
    fontSize: 13,
    fontWeight: '700',
  },
  transCed: {
    color: C.muted,
    fontSize: 11,
    marginTop: 1,
  },
  transMonto: {
    color: C.text,
    fontSize: 14,
    fontWeight: '800',
  },
  transMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  transHora: {
    color: C.muted,
    fontSize: 10,
  },
  transSelloBadge: {
    backgroundColor: '#1E3A1E',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  transSelloText: {
    color: '#4CAF50',
    fontSize: 9,
    fontWeight: '700',
  },
  transPuntos: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },

  // ── Modal overlay ──────────────────────────────────────────────────────────
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'flex-end',
  },

  // ── Scanner modal ──────────────────────────────────────────────────────────
  scannerContainer: {
    backgroundColor: C.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 36,
    borderTopWidth: 1,
    borderColor: C.gold + '30',
  },
  scannerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  scannerTitle: {
    color: C.gold,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2.5,
  },
  scannerCloseBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: C.card2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scannerCloseText: {
    color: C.muted,
    fontSize: 14,
  },
  scannerViewfinder: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginBottom: 16,
    position: 'relative',
    backgroundColor: '#000000A0',
    borderRadius: 8,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: C.gold,
    shadowColor: C.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  scannerCornerTL: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 24,
    height: 24,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderColor: C.gold,
  },
  scannerCornerTR: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderColor: C.gold,
  },
  scannerCornerBL: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    width: 24,
    height: 24,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderColor: C.gold,
  },
  scannerCornerBR: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 24,
    height: 24,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderColor: C.gold,
  },
  scannerQRIcon: {
    fontSize: 80,
    opacity: 0.15,
  },
  scannerInstructions: {
    color: C.muted,
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 18,
  },
  scannerDemoLabel: {
    color: C.muted,
    fontSize: 11,
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 1,
  },
  scannerDemoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: C.card2,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: C.gold + '20',
  },
  scannerDemoBtnIcon: {
    fontSize: 22,
  },
  scannerDemoBtnName: {
    color: C.text,
    fontSize: 14,
    fontWeight: '600',
  },
  scannerDemoBtnCed: {
    color: C.muted,
    fontSize: 11,
    marginTop: 2,
  },

  // ── Registro modal ────────────────────────────────────────────────────────
  regContainer: {
    backgroundColor: C.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 36,
    borderTopWidth: 1,
    borderColor: C.gold + '30',
  },
  regClientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 20,
    backgroundColor: C.card2,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: C.gold + '20',
  },
  regAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: C.bg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: C.gold,
  },
  regAvatarText: {
    color: C.gold,
    fontSize: 20,
    fontWeight: '800',
  },
  regClientName: {
    color: C.text,
    fontSize: 15,
    fontWeight: '700',
  },
  regClientCed: {
    color: C.muted,
    fontSize: 11,
    marginTop: 1,
  },
  regNivelBadge: {
    backgroundColor: C.gold + '20',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginTop: 5,
  },
  regNivelText: {
    color: C.goldLight,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  regPuntosBox: {
    alignItems: 'center',
    backgroundColor: C.bg,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: C.gold + '30',
  },
  regPuntosNum: {
    color: C.gold,
    fontSize: 20,
    fontWeight: '900',
  },
  regPuntosLabel: {
    color: C.muted,
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 1,
  },
  regFieldLabel: {
    color: C.gold,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 8,
  },
  regInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card2,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: C.gold + '50',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  regCurrencySymbol: {
    color: C.gold,
    fontSize: 22,
    fontWeight: '800',
    marginRight: 8,
  },
  regInput: {
    flex: 1,
    color: C.text,
    fontSize: 28,
    fontWeight: '800',
    paddingVertical: 14,
    letterSpacing: 1,
  },
  regCOPLabel: {
    color: C.muted,
    fontSize: 13,
    fontWeight: '700',
  },
  regPreviewCard: {
    backgroundColor: C.card2,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: C.gold + '20',
    gap: 8,
  },
  regPreviewTitle: {
    color: C.gold,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 4,
  },
  regPreviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  regPreviewIcon: {
    fontSize: 16,
    width: 24,
    textAlign: 'center',
  },
  regPreviewLabel: {
    flex: 1,
    color: C.muted,
    fontSize: 12,
  },
  regPreviewVal: {
    fontSize: 13,
    fontWeight: '700',
  },
  sellobanner: {
    backgroundColor: '#1E3A1E',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#4CAF5060',
  },
  sellobannerText: {
    color: '#4CAF50',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  regActions: {
    flexDirection: 'row',
    gap: 12,
  },
  regCancelBtn: {
    flex: 1,
    backgroundColor: C.card2,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.muted + '30',
  },
  regCancelText: {
    color: C.muted,
    fontSize: 14,
    fontWeight: '700',
  },
  regConfirmBtn: {
    flex: 2,
    backgroundColor: C.gold,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: C.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  regConfirmText: {
    color: '#1A0F00',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  // ── Success modal ──────────────────────────────────────────────────────────
  successBox: {
    backgroundColor: C.card,
    borderRadius: 24,
    padding: 28,
    margin: 20,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: C.gold + '40',
    shadowColor: C.gold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  successIcon: {
    fontSize: 56,
    marginBottom: 10,
  },
  successTitle: {
    color: C.gold,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 3,
    marginBottom: 6,
  },
  successCliente: {
    color: C.text,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 20,
  },
  successStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card2,
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    width: '100%',
    justifyContent: 'center',
    gap: 0,
    borderWidth: 1,
    borderColor: C.gold + '25',
  },
  successStat: {
    flex: 1,
    alignItems: 'center',
  },
  successStatNum: {
    color: C.text,
    fontSize: 18,
    fontWeight: '900',
  },
  successStatLabel: {
    color: C.muted,
    fontSize: 10,
    marginTop: 3,
    letterSpacing: 1,
  },
  successStatDivider: {
    width: 1,
    height: 36,
    backgroundColor: C.gold + '30',
  },
  successBtn: {
    backgroundColor: C.gold,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 40,
    shadowColor: C.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  successBtnText: {
    color: '#1A0F00',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
