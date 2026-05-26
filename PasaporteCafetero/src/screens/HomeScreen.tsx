import React from 'react';
import {
  StyleSheet, Text, View, ScrollView,
  TouchableOpacity, SafeAreaView, Dimensions, StatusBar
} from 'react-native';
import { useApp } from '../context/AppContext';
import { MUNICIPIOS } from '../data/mockData';

const { width } = Dimensions.get('window');
const C = {
  bg: '#1A0F00', card: '#2C1A00', card2: '#3D2400',
  gold: '#C8860A', goldLight: '#E8A830',
  green: '#2E5016', greenLight: '#4A7A25',
  text: '#F5EDD8', muted: '#A89070', white: '#FFFFFF',
};

const AGENDA = [
  { icon: '☕', titulo: 'Cata de Café Especial', hora: '11:00 a.m. - 12:30 p.m.', lugar: 'Salón de Cataciones' },
  { icon: '🎤', titulo: 'Charla: Innovación en Café', hora: '2:00 p.m. - 3:30 p.m.', lugar: 'Auditorio Principal' },
  { icon: '🎵', titulo: 'Show Musical en Vivo', hora: '6:00 p.m. - 8:00 p.m.', lugar: 'Plazoleta Principal' },
];

const CATEGORIAS = [
  { icon: '☕', label: 'Café de Origen' },
  { icon: '🎨', label: 'Artesanías' },
  { icon: '🍽️', label: 'Gastronomía' },
  { icon: '🌿', label: 'Agroturismo' },
];

const ACCESOS = [
  { icon: '📷', label: 'Escanear QR' },
  { icon: '🗺️', label: 'Mapa de la Feria' },
  { icon: '🏪', label: 'Stands' },
  { icon: '🏆', label: 'Ranking' },
  { icon: '🏅', label: 'Mis Sellos' },
  { icon: '🛒', label: 'Mis Compras' },
];

export default function HomeScreen() {
  const { state } = useApp();
  const usuario = state.usuario;
  const puntos = usuario?.puntos ?? 0;
  const sellos = usuario?.sellos?.length ?? 0;
  const nombre = usuario?.nombre ?? 'Cafetero';
  const nivel = usuario?.nivel ?? 'Visitante';

  const getNivelNum = () => {
    if (puntos >= 500) return 4;
    if (puntos >= 250) return 3;
    if (puntos >= 100) return 2;
    return 1;
  };

  const totalCompras = state.transacciones.reduce(
    (sum, t) => sum + ((t as any).monto ?? 0), 0
  );

  const notifNoLeidas = state.notificaciones.filter(n => !n.leida).length;

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.card} />
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={s.header}>
          <View style={s.headerRow}>
            <View>
              <View style={s.brandRow}>
                <Text style={s.brandIcon}>🌿</Text>
                <View>
                  <Text style={s.brand1}>PASAPORTE</Text>
                  <Text style={s.brand2}>CAFETERO</Text>
                </View>
              </View>
              <Text style={s.headerSub}>Feria Internacional del Café{'\n'}Chaparral, Tolima 2026</Text>
            </View>
            <View style={s.headerRight}>
              <TouchableOpacity style={s.bellWrap}>
                <Text style={s.bellIcon}>🔔</Text>
                {notifNoLeidas > 0 && (
                  <View style={s.badge}>
                    <Text style={s.badgeText}>{notifNoLeidas}</Text>
                  </View>
                )}
              </TouchableOpacity>
              <View style={s.avatar}>
                <Text style={s.avatarText}>{nombre.charAt(0).toUpperCase()}</Text>
              </View>
            </View>
          </View>

          {/* SALUDO */}
          <Text style={s.saludo}>¡Hola, {nombre.split(' ')[0]}!</Text>
          <Text style={s.saludoSub}>Tu viaje cafetero apenas comienza</Text>

          {/* STATS GRID */}
          <View style={s.statsGrid}>
            <View style={s.statBox}>
              <Text style={s.statIcon}>⭐</Text>
              <Text style={s.statVal}>{puntos.toLocaleString()}</Text>
              <Text style={s.statKey}>PUNTOS TOTALES</Text>
              <Text style={s.statSub}>puntos</Text>
            </View>
            <View style={s.statBox}>
              <Text style={s.statIcon}>📍</Text>
              <Text style={s.statVal}>{sellos} / {MUNICIPIOS.length}</Text>
              <Text style={s.statKey}>MUNICIPIOS VISITADOS</Text>
              <Text style={s.statSub}>sellos obtenidos</Text>
            </View>
            <View style={s.statBox}>
              <Text style={s.statIcon}>🛒</Text>
              <Text style={s.statVal}>${totalCompras.toLocaleString()}</Text>
              <Text style={s.statKey}>COMPRAS TOTALES</Text>
              <Text style={s.statSub}>COP</Text>
            </View>
            <View style={s.statBox}>
              <Text style={s.statIcon}>🏅</Text>
              <Text style={s.statVal}>{nivel}</Text>
              <Text style={s.statKey}>TU NIVEL ACTUAL</Text>
              <Text style={s.statSub}>Nivel {getNivelNum()}</Text>
            </View>
          </View>
        </View>

        {/* PASAPORTE BANNER */}
        <View style={s.pasaporteBanner}>
          <View style={s.pasaporteLeft}>
            <Text style={s.pasaporteTitleSm}>PASAPORTE CAFETERO</Text>
            <Text style={s.pasaporteSub}>TU IDENTIDAD CAFETERA</Text>
            <TouchableOpacity style={s.pasaporteBtn}>
              <Text style={s.pasaporteBtnText}>VER MI PASAPORTE</Text>
            </TouchableOpacity>
          </View>
          <Text style={s.pasaporteEmoji}>🪪</Text>
        </View>

        {/* ACCESOS RÁPIDOS */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>ACCESOS RÁPIDOS</Text>
          <View style={s.accesosGrid}>
            {ACCESOS.map((a, i) => (
              <TouchableOpacity key={i} style={s.accesoItem}>
                <View style={s.accesoIconBox}>
                  <Text style={s.accesoIcon}>{a.icon}</Text>
                </View>
                <Text style={s.accesoLabel}>{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* HAPPY HOUR / ACTIVIDAD EN VIVO */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>ACTIVIDAD EN VIVO</Text>
          <View style={[s.liveCard, state.happyHour && s.liveCardActive]}>
            <View style={s.liveRow}>
              <View style={[s.liveDot, state.happyHour && s.liveDotActive]} />
              <View style={{ flex: 1 }}>
                <Text style={s.liveTitle}>
                  {state.happyHour ? 'Happy Hour Activo' : 'Happy Hour Inactivo'}
                </Text>
                <Text style={s.liveSub}>
                  {state.happyHour ? 'Doble de puntos hasta las 5:00 p.m.' : 'Próximamente puntos dobles'}
                </Text>
              </View>
              {state.happyHour && <Text style={s.live2x}>2X</Text>}
            </View>
          </View>
          <View style={[s.liveCard, { marginTop: 8 }]}>
            <View style={s.liveRow}>
              <Text style={{ fontSize: 24 }}>🏪</Text>
              <View style={{ flex: 1 }}>
                <Text style={s.liveTitle}>Stand Destacado</Text>
                <Text style={s.liveTitle}>Café Planadas Premium</Text>
                <Text style={s.liveSub}>Descuento especial hoy</Text>
              </View>
            </View>
          </View>
        </View>

        {/* PREMIOS BANNER */}
        <View style={s.premiosBanner}>
          <View style={{ flex: 1 }}>
            <Text style={s.premiosTitle}>¡Colecciona sellos,{'\n'}suma puntos y gana{'\n'}premios increíbles!</Text>
            <TouchableOpacity style={s.premiosBtn}>
              <Text style={s.premiosBtnText}>Ver premios</Text>
            </TouchableOpacity>
          </View>
          <Text style={s.premiosEmoji}>🎁</Text>
        </View>

        {/* CATEGORIAS */}
        <View style={s.section}>
          <View style={s.sectionRow}>
            <Text style={s.sectionTitle}>CATEGORÍAS</Text>
            <TouchableOpacity>
              <Text style={s.verTodas}>Ver todas</Text>
            </TouchableOpacity>
          </View>
          <View style={s.catRow}>
            {CATEGORIAS.map((c, i) => (
              <TouchableOpacity key={i} style={s.catItem}>
                <View style={s.catIconBox}>
                  <Text style={s.catIcon}>{c.icon}</Text>
                </View>
                <Text style={s.catLabel}>{c.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* MUNICIPIOS */}
        <View style={s.section}>
          <View style={s.sectionRow}>
            <Text style={s.sectionTitle}>LISTA DE MUNICIPIOS</Text>
            <TouchableOpacity>
              <Text style={s.verTodas}>Ver todas</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {MUNICIPIOS.map((m, i) => (
              <TouchableOpacity key={m.id} style={s.munCard}>
                <View style={[s.munIconBox, { backgroundColor: m.color + '33' }]}>
                  <Text style={s.munEmoji}>{m.emoji}</Text>
                </View>
                <Text style={s.munNombre}>{m.nombre}</Text>
                <Text style={s.munSub}>Tolima</Text>
                <View style={s.munRating}>
                  <Text style={s.munStar}>⭐</Text>
                  <Text style={s.munRatingText}>4.{7 + (i % 3)}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* AGENDA */}
        <View style={s.section}>
          <View style={s.sectionRow}>
            <Text style={s.sectionTitle}>AGENDA DE HOY</Text>
            <TouchableOpacity>
              <Text style={s.verTodas}>Ver agenda completa</Text>
            </TouchableOpacity>
          </View>
          {AGENDA.map((a, i) => (
            <View key={i} style={s.agendaItem}>
              <Text style={s.agendaIcon}>{a.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={s.agendaTitulo}>{a.titulo}</Text>
                <Text style={s.agendaHora}>{a.hora}</Text>
                <Text style={s.agendaLugar}>{a.lugar}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* PROGRESO SELLOS */}
        <View style={s.section}>
          <View style={s.progresoCard}>
            <Text style={s.progresoLabel}>TU PROGRESO · Completa tu colección</Text>
            <View style={s.progresoBar}>
              <View style={[s.progresoFill, { width: `${(sellos / MUNICIPIOS.length) * 100}%` }]} />
            </View>
            <Text style={s.progresoText}>{sellos} / {MUNICIPIOS.length} sellos obtenidos</Text>
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* BOTTOM NAV */}
      <View style={s.bottomNav}>
        {[
          { icon: '🏠', label: 'INICIO', active: true },
          { icon: '🗺️', label: 'MAPA', active: false },
          { icon: '📷', label: '', qr: true, active: false },
          { icon: '📊', label: 'RANKING', active: false },
          { icon: '👤', label: 'PERFIL', active: false },
        ].map((n, i) => (
          <TouchableOpacity key={i} style={s.navItem}>
            {n.qr ? (
              <View style={s.navQR}>
                <Text style={{ fontSize: 22 }}>📷</Text>
              </View>
            ) : (
              <>
                <Text style={s.navIcon}>{n.icon}</Text>
                <Text style={[s.navLabel, n.active && s.navLabelActive]}>{n.label}</Text>
              </>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  scroll: { flex: 1, backgroundColor: C.bg },
  header: { backgroundColor: C.card, padding: 20, paddingBottom: 24 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandIcon: { fontSize: 28 },
  brand1: { fontSize: 16, fontWeight: '900', color: C.gold, letterSpacing: 3 },
  brand2: { fontSize: 12, fontWeight: '700', color: C.goldLight, letterSpacing: 2 },
  headerSub: { fontSize: 10, color: C.muted, marginTop: 4, lineHeight: 14 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  bellWrap: { position: 'relative' },
  bellIcon: { fontSize: 22 },
  badge: { position: 'absolute', top: -4, right: -4, backgroundColor: '#E53935', borderRadius: 8, minWidth: 16, height: 16, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 9, color: C.white, fontWeight: '700' },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: C.goldLight },
  avatarText: { fontSize: 16, fontWeight: '800', color: C.bg },
  saludo: { fontSize: 22, fontWeight: '800', color: C.text, marginBottom: 2 },
  saludoSub: { fontSize: 12, color: C.muted, marginBottom: 16 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  statBox: { width: (width - 40 - 8) / 2, backgroundColor: C.card2, borderRadius: 12, padding: 12, borderWidth: 0.5, borderColor: C.gold + '40' },
  statIcon: { fontSize: 20, marginBottom: 4 },
  statVal: { fontSize: 18, fontWeight: '800', color: C.text },
  statKey: { fontSize: 9, color: C.gold, fontWeight: '700', letterSpacing: 0.5, marginTop: 2 },
  statSub: { fontSize: 10, color: C.muted, marginTop: 1 },
  pasaporteBanner: { margin: 16, backgroundColor: C.green, borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 0.5, borderColor: C.goldLight + '60' },
  pasaporteLeft: { flex: 1 },
  pasaporteTitleSm: { fontSize: 14, fontWeight: '900', color: C.goldLight, letterSpacing: 1 },
  pasaporteSub: { fontSize: 10, color: C.text + 'CC', marginBottom: 12 },
  pasaporteBtn: { backgroundColor: C.gold + '33', borderWidth: 1, borderColor: C.gold, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, alignSelf: 'flex-start' },
  pasaporteBtnText: { fontSize: 11, fontWeight: '700', color: C.goldLight },
  pasaporteEmoji: { fontSize: 52 },
  section: { paddingHorizontal: 16, marginBottom: 20 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 12, fontWeight: '800', color: C.gold, letterSpacing: 1.5, marginBottom: 12 },
  verTodas: { fontSize: 11, color: C.muted },
  accesosGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  accesoItem: { width: (width - 32 - 16) / 3, alignItems: 'center', backgroundColor: C.card, borderRadius: 12, padding: 12, borderWidth: 0.5, borderColor: C.gold + '30' },
  accesoIconBox: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.card2, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  accesoIcon: { fontSize: 22 },
  accesoLabel: { fontSize: 10, color: C.text, textAlign: 'center', fontWeight: '600' },
  liveCard: { backgroundColor: C.card, borderRadius: 12, padding: 14, borderWidth: 0.5, borderColor: C.gold + '30' },
  liveCardActive: { borderColor: C.gold, backgroundColor: C.green },
  liveRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  liveDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: C.muted },
  liveDotActive: { backgroundColor: '#4CAF50' },
  liveTitle: { fontSize: 13, fontWeight: '700', color: C.text },
  liveSub: { fontSize: 11, color: C.muted, marginTop: 2 },
  live2x: { fontSize: 28, fontWeight: '900', color: C.goldLight },
  premiosBanner: { marginHorizontal: 16, marginBottom: 20, backgroundColor: C.card2, borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 0.5, borderColor: C.gold + '40' },
  premiosTitle: { fontSize: 18, fontWeight: '800', color: C.text, lineHeight: 24, marginBottom: 12 },
  premiosBtn: { backgroundColor: C.gold + '33', borderWidth: 1, borderColor: C.gold, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, alignSelf: 'flex-start' },
  premiosBtnText: { fontSize: 12, fontWeight: '700', color: C.goldLight },
  premiosEmoji: { fontSize: 64 },
  catRow: { flexDirection: 'row', gap: 8 },
  catItem: { flex: 1, alignItems: 'center', backgroundColor: C.card, borderRadius: 12, padding: 12, borderWidth: 0.5, borderColor: C.gold + '30' },
  catIconBox: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.card2, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  catIcon: { fontSize: 22 },
  catLabel: { fontSize: 9, color: C.text, textAlign: 'center', fontWeight: '600' },
  munCard: { backgroundColor: C.card, borderRadius: 14, padding: 14, marginRight: 10, width: 130, borderWidth: 0.5, borderColor: C.gold + '30' },
  munIconBox: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  munEmoji: { fontSize: 26 },
  munNombre: { fontSize: 12, fontWeight: '700', color: C.text },
  munSub: { fontSize: 10, color: C.muted },
  munRating: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 6 },
  munStar: { fontSize: 11 },
  munRatingText: { fontSize: 11, color: C.goldLight, fontWeight: '600' },
  agendaItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, backgroundColor: C.card, borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 0.5, borderColor: C.gold + '30' },
  agendaIcon: { fontSize: 24 },
  agendaTitulo: { fontSize: 13, fontWeight: '700', color: C.text },
  agendaHora: { fontSize: 11, color: C.gold, marginTop: 2 },
  agendaLugar: { fontSize: 10, color: C.muted, marginTop: 1 },
  progresoCard: { backgroundColor: C.card, borderRadius: 14, padding: 16, borderWidth: 0.5, borderColor: C.gold + '40' },
  progresoLabel: { fontSize: 10, color: C.gold, fontWeight: '700', letterSpacing: 0.5, marginBottom: 10 },
  progresoBar: { height: 8, backgroundColor: C.card2, borderRadius: 4, overflow: 'hidden', marginBottom: 6 },
  progresoFill: { height: 8, backgroundColor: C.gold, borderRadius: 4 },
  progresoText: { fontSize: 11, color: C.muted },
  bottomNav: { flexDirection: 'row', backgroundColor: C.card, borderTopWidth: 0.5, borderTopColor: C.gold + '40', paddingVertical: 10, paddingHorizontal: 8, paddingBottom: 20 },
  navItem: { flex: 1, alignItems: 'center', gap: 3 },
  navIcon: { fontSize: 20 },
  navLabel: { fontSize: 8, color: C.muted, fontWeight: '600', letterSpacing: 0.5 },
  navLabelActive: { color: C.gold },
  navQR: { width: 52, height: 52, borderRadius: 26, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center', marginTop: -20, borderWidth: 3, borderColor: C.card },
});
