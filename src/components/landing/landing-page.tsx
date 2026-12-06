import { Image } from 'expo-image';
import { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type PressableStateCallbackType,
} from 'react-native';

import { Fonts } from '@/constants/theme';

import { brand, logoAspectRatio } from './brand';
import { WaitlistForm } from './waitlist-form';

const logo = require('@/assets/images/apnasaath-navy-gold.png');

type Feature = {
  title: string;
  body: string;
};

const features: Feature[] = [
  {
    title: 'Daily family care',
    body: 'A daily view of how everyone is doing and what the household needs today. Any family can use it, not only one kind of home.',
  },
  {
    title: 'Medicine and routine reminder',
    body: 'Reminders for medicines and the routines a household repeats, shared only with the people you choose.',
  },
  {
    title: 'Home needs request',
    body: 'Ask for groceries, a ride, a repair, or another household need without a long group chat.',
  },
  {
    title: 'Family connection reminders',
    body: 'A gentle nudge to call, visit, or send a message before the week slips by.',
  },
  {
    title: 'Family emergency SOS',
    body: 'Alert the people in your family circle when someone needs help now. This reaches your family. It does not replace local emergency services.',
  },
  {
    title: 'AI family assistant',
    body: 'Ask for a reminder, a list, or a plain summary of what the family has planned. The assistant is part of the launch plan and is not connected yet.',
  },
  {
    title: 'Family task management',
    body: 'See who is doing what, and pick up a task you can take so daily work does not sit with one person.',
  },
  {
    title: 'Important document locker',
    body: 'Keep copies of papers the family may need, visible only to the people you invite. How files are handled will be explained before launch.',
  },
  {
    title: 'Family expense and bill manager',
    body: 'Track shared bills and household spending so the family can see what is due and who is covering it.',
  },
  {
    title: 'FamilyCare AI',
    body: 'Help with everyday care: routines, reminders, and what to follow up on. It supports the family and does not replace a doctor or emergency services.',
  },
];

const steps = [
  {
    title: 'Create a family circle',
    body: 'Start a private circle for your family, whoever that is.',
  },
  {
    title: 'Invite family members',
    body: 'Add the people you choose. No one else can join on their own.',
  },
  {
    title: 'Use it together, every day',
    body: 'Share check-ins, reminders, and tasks so daily life does not sit with one person.',
  },
];

function scrollToSection(id: string) {
  if (Platform.OS !== 'web') return;
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Logo({ width, decorative = false }: { width: number; decorative?: boolean }) {
  return (
    <Image
      accessibilityLabel={
        decorative
          ? undefined
          : 'ApnaSaath logo with the tagline A little closer, every day, beside the app icon.'
      }
      accessible={!decorative}
      contentFit="contain"
      source={logo}
      style={{ width, height: width / logoAspectRatio }}
    />
  );
}

function Heading({
  level,
  children,
  style,
}: {
  level: 1 | 2 | 3;
  children: string;
  style: object;
}) {
  return (
    <Text accessibilityRole="header" aria-level={level} style={style}>
      {children}
    </Text>
  );
}

function NavLink({ id, label, onNavigate }: { id: string; label: string; onNavigate?: () => void }) {
  return (
    <Pressable
      accessibilityRole="link"
      onPress={() => {
        onNavigate?.();
        scrollToSection(id);
      }}
      style={({ pressed }) => [styles.navLink, pressed && styles.navLinkPressed]}>
      <Text style={styles.navLinkText}>{label}</Text>
    </Pressable>
  );
}

function JoinButton({ compact }: { compact: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => scrollToSection('waitlist')}
      style={({ pressed }: PressableStateCallbackType) => [
        styles.joinButton,
        compact && styles.joinButtonCompact,
        pressed && styles.joinButtonPressed,
      ]}>
      <Text style={styles.joinButtonText}>Join the waitlist</Text>
    </Pressable>
  );
}

function FeatureCard({ index, title, body }: Feature & { index: number }) {
  return (
    <View style={styles.card}>
      <Text style={styles.featureIndex}>{index}</Text>
      <Heading level={3} style={styles.cardTitle}>
        {title}
      </Heading>
      <Text style={styles.cardBody}>{body}</Text>
    </View>
  );
}

export function LandingPage() {
  const { width } = useWindowDimensions();
  const compact = width < 760;
  const navCompact = width < 980;
  const wide = width >= 1080;
  const [menuOpen, setMenuOpen] = useState(false);
  const heroLogoWidth = Math.min(width - (compact ? 40 : 80), wide ? 520 : 420);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={[styles.headerInner, navCompact && styles.headerInnerCompact]}>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="ApnaSaath home"
            onPress={() => scrollToSection('top')}
            style={styles.logoButton}>
            <Logo decorative width={navCompact ? 148 : 196} />
          </Pressable>
          {navCompact ? (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: menuOpen }}
              onPress={() => setMenuOpen((open) => !open)}
              style={({ pressed }) => [styles.menuButton, pressed && styles.navLinkPressed]}>
              <Text style={styles.menuButtonText}>{menuOpen ? 'Close' : 'Menu'}</Text>
            </Pressable>
          ) : (
            <View style={styles.navRow}>
              <NavLink id="features" label="Features" />
              <NavLink id="how-it-works" label="How it works" />
              <NavLink id="privacy" label="Privacy" />
              <JoinButton compact={false} />
            </View>
          )}
        </View>
        {navCompact && menuOpen ? (
          <View style={styles.mobileMenu}>
            <NavLink id="features" label="Features" onNavigate={() => setMenuOpen(false)} />
            <NavLink id="how-it-works" label="How it works" onNavigate={() => setMenuOpen(false)} />
            <NavLink id="privacy" label="Privacy" onNavigate={() => setMenuOpen(false)} />
            <JoinButton compact />
          </View>
        ) : null}
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View nativeID="top" style={[styles.hero, wide && styles.heroWide]}>
          <View style={styles.heroCopy}>
            <Text style={styles.eyebrow}>For every family, every day</Text>
            <Heading level={1} style={compact ? styles.h1Compact : styles.h1}>
              One place for what your family needs.
            </Heading>
            <Text style={styles.lede}>
              ApnaSaath is for any family, and for anyone who wants to use it day to day. Stay in
              touch, remember what matters, and share the ordinary things a household needs. The
              app is not available yet. Join the waitlist and we will let you know when it opens.
            </Text>
            <View nativeID="waitlist">
              <WaitlistForm idPrefix="hero-waitlist" />
            </View>
          </View>
          <View style={styles.heroArt}>
            <Logo width={heroLogoWidth} />
          </View>
        </View>

        <View nativeID="features" style={styles.section}>
          <Text style={styles.eyebrow}>For any family, every day</Text>
          <Heading level={2} style={compact ? styles.h2Compact : styles.h2}>
            Ten ways ApnaSaath helps at home
          </Heading>
          <Text style={styles.sectionIntro}>
            These are the features planned for launch. Anyone in a family can use them day to day.
            They are not switched on yet.
          </Text>
          <View style={[styles.grid, !compact && styles.gridRow]}>
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} index={index + 1} {...feature} />
            ))}
          </View>
        </View>

        <View nativeID="how-it-works" style={styles.section}>
          <Text style={styles.eyebrow}>A simple start</Text>
          <Heading level={2} style={compact ? styles.h2Compact : styles.h2}>
            How it works
          </Heading>
          <View style={[styles.grid, !compact && styles.gridRow]}>
            {steps.map((step, index) => (
              <View key={step.title} style={styles.step}>
                <Text style={styles.stepNumber}>{index + 1}</Text>
                <Heading level={3} style={styles.cardTitle}>
                  {step.title}
                </Heading>
                <Text style={styles.cardBody}>{step.body}</Text>
              </View>
            ))}
          </View>
        </View>

        <View nativeID="privacy" style={styles.section}>
          <View style={styles.trust}>
            <Text style={styles.eyebrow}>Your circle, your choices</Text>
            <Heading level={2} style={compact ? styles.h2Compact : styles.h2}>
              Families decide who is invited and what is shared
            </Heading>
            <Text style={styles.trustBody}>
              A family circle is private to the people you invite. You choose what check-ins,
              reminders, and tasks are visible there. ApnaSaath is still being prepared, and a full
              privacy notice will be published before anyone is asked to create an account. This
              page does not claim the app is already certified or fully secured.
            </Text>
          </View>
        </View>

        <View nativeID="join" style={styles.closing}>
          <Heading level={2} style={compact ? styles.h2Compact : styles.h2}>
            Be a little closer, starting at launch.
          </Heading>
          <Text style={styles.sectionIntro}>
            Leave your email if you want to hear when ApnaSaath opens.
          </Text>
          <WaitlistForm idPrefix="closing-waitlist" />
        </View>

        <View nativeID="contact" style={styles.footer}>
          <View style={styles.footerBrand}>
            <Heading level={2} style={styles.footerName}>
              ApnaSaath
            </Heading>
            <Text style={styles.footerTagline}>A little closer, every day.</Text>
          </View>
          <View style={styles.footerLinks}>
            <Pressable
              accessibilityRole="link"
              onPress={() => scrollToSection('privacy')}
              style={({ pressed }) => [styles.footerLink, pressed && styles.navLinkPressed]}>
              <Text style={styles.footerLinkText}>Privacy</Text>
            </Pressable>
            <Pressable
              accessibilityRole="link"
              onPress={() => scrollToSection('contact')}
              style={({ pressed }) => [styles.footerLink, pressed && styles.navLinkPressed]}>
              <Text style={styles.footerLinkText}>Contact</Text>
            </Pressable>
          </View>
          <Text style={styles.footerNote}>
            Privacy and Contact are placeholders. A privacy notice and a contact address will be
            added before launch.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: brand.ivory,
    flex: 1,
  },
  header: {
    backgroundColor: brand.ivory,
    borderBottomColor: brand.line,
    borderBottomWidth: 1,
    zIndex: 2,
  },
  headerInner: {
    alignItems: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'space-between',
    maxWidth: 1120,
    paddingHorizontal: 24,
    paddingVertical: 8,
    width: '100%',
  },
  headerInnerCompact: {
    paddingHorizontal: 16,
  },
  logoButton: {
    borderRadius: 12,
  },
  navRow: {
    alignItems: 'center',
    flexDirection: 'row',
    flexShrink: 1,
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'flex-end',
  },
  navLink: {
    borderRadius: 10,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  navLinkPressed: {
    backgroundColor: brand.tint,
  },
  navLinkText: {
    color: brand.ink,
    fontFamily: Fonts?.sans,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
  },
  menuButton: {
    borderColor: brand.line,
    borderRadius: 12,
    borderWidth: 1,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  menuButtonText: {
    color: brand.ink,
    fontFamily: Fonts?.sans,
    fontSize: 16,
    fontWeight: '700',
  },
  mobileMenu: {
    gap: 4,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  joinButton: {
    alignItems: 'center',
    backgroundColor: brand.ink,
    borderRadius: 999,
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 18,
  },
  joinButtonCompact: {
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  joinButtonPressed: {
    opacity: 0.88,
  },
  joinButtonText: {
    color: '#FFFFFF',
    fontFamily: Fonts?.sans,
    fontSize: 16,
    fontWeight: '700',
  },
  scroll: {
    alignSelf: 'center',
    maxWidth: 1120,
    paddingBottom: 48,
    width: '100%',
  },
  hero: {
    gap: 12,
    paddingHorizontal: 24,
    paddingTop: 36,
    paddingBottom: 20,
  },
  heroWide: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 28,
    paddingTop: 56,
  },
  heroCopy: {
    flex: 1,
    gap: 16,
    minWidth: 280,
  },
  heroArt: {
    alignItems: 'center',
    flexShrink: 1,
  },
  eyebrow: {
    color: brand.goldDeep,
    fontFamily: Fonts?.sans,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
    lineHeight: 22,
    textTransform: 'uppercase',
  },
  h1: {
    color: brand.ink,
    fontFamily: Fonts?.sans,
    fontSize: 56,
    fontWeight: '700',
    letterSpacing: -1,
    lineHeight: 62,
  },
  h1Compact: {
    color: brand.ink,
    fontFamily: Fonts?.sans,
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: -0.6,
    lineHeight: 42,
  },
  h2: {
    color: brand.ink,
    fontFamily: Fonts?.sans,
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: -0.4,
    lineHeight: 44,
  },
  h2Compact: {
    color: brand.ink,
    fontFamily: Fonts?.sans,
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 36,
  },
  lede: {
    color: brand.muted,
    fontFamily: Fonts?.sans,
    fontSize: 19,
    lineHeight: 30,
    maxWidth: 640,
  },
  section: {
    gap: 16,
    paddingHorizontal: 24,
    paddingVertical: 36,
  },
  sectionTint: {
    backgroundColor: brand.tint,
    borderRadius: 28,
    marginHorizontal: 12,
  },
  sectionIntro: {
    color: brand.muted,
    fontFamily: Fonts?.sans,
    fontSize: 18,
    lineHeight: 28,
    maxWidth: 680,
  },
  grid: {
    gap: 16,
    marginTop: 8,
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: brand.white,
    borderColor: brand.line,
    borderRadius: 22,
    borderWidth: 1,
    flexGrow: 1,
    flexBasis: '46%',
    gap: 8,
    minWidth: 260,
    padding: 22,
  },
  featureIndex: {
    alignSelf: 'flex-start',
    backgroundColor: brand.gold,
    borderRadius: 999,
    color: brand.navy,
    fontFamily: Fonts?.sans,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
    minWidth: 32,
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 4,
    textAlign: 'center',
  },
  cardTitle: {
    color: brand.ink,
    fontFamily: Fonts?.sans,
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
  },
  cardBody: {
    color: brand.muted,
    fontFamily: Fonts?.sans,
    fontSize: 17,
    lineHeight: 26,
  },
  step: {
    backgroundColor: brand.white,
    borderColor: brand.line,
    borderRadius: 22,
    borderWidth: 1,
    flex: 1,
    gap: 8,
    minWidth: 220,
    padding: 22,
  },
  stepNumber: {
    alignSelf: 'flex-start',
    backgroundColor: brand.ink,
    borderRadius: 999,
    color: brand.white,
    fontFamily: Fonts?.sans,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 28,
    minWidth: 40,
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 4,
    textAlign: 'center',
  },
  trust: {
    backgroundColor: brand.white,
    borderColor: brand.line,
    borderRadius: 28,
    borderWidth: 1,
    gap: 14,
    padding: 28,
  },
  trustBody: {
    color: brand.muted,
    fontFamily: Fonts?.sans,
    fontSize: 18,
    lineHeight: 30,
    maxWidth: 760,
  },
  closing: {
    gap: 16,
    marginHorizontal: 12,
    backgroundColor: brand.ivoryDeep,
    borderRadius: 28,
    padding: 28,
  },
  footer: {
    gap: 12,
    paddingHorizontal: 24,
    paddingTop: 36,
  },
  footerBrand: {
    gap: 4,
  },
  footerName: {
    color: brand.ink,
    fontFamily: Fonts?.sans,
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
  },
  footerTagline: {
    color: brand.goldDeep,
    fontFamily: Fonts?.sans,
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 24,
  },
  footerLinks: {
    flexDirection: 'row',
    gap: 8,
  },
  footerLink: {
    borderRadius: 10,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  footerLinkText: {
    color: brand.ink,
    fontFamily: Fonts?.sans,
    fontSize: 16,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  footerNote: {
    color: brand.muted,
    fontFamily: Fonts?.sans,
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 640,
  },
});
