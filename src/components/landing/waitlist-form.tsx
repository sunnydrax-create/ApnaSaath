import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Fonts } from '@/constants/theme';

import { brand } from './brand';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type WaitlistFormProps = {
  idPrefix: string;
};

/**
 * Front-end demo only. There is no mailing-list service configured.
 * Connect `submitToWaitlist` to that service before launch.
 * Until then, do not store or transmit the address.
 */
function submitToWaitlist(_email: string) {
  return { accepted: true as const };
}

export function WaitlistForm({ idPrefix }: WaitlistFormProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [succeeded, setSucceeded] = useState(false);
  const labelId = `${idPrefix}-label`;
  const errorId = `${idPrefix}-error`;

  function onJoin() {
    const value = email.trim();
    if (!value) {
      setSucceeded(false);
      setError('Enter an email address to join the waitlist.');
      return;
    }
    if (!emailPattern.test(value)) {
      setSucceeded(false);
      setError('Enter a complete email address, such as name@email.com.');
      return;
    }

    submitToWaitlist(value);
    setEmail('');
    setError(null);
    setSucceeded(true);
  }

  return (
    <View style={styles.form}>
      <Text nativeID={labelId} style={styles.label}>
        Email address
      </Text>
      <View style={styles.row}>
        <TextInput
          accessibilityLabel="Email address"
          accessibilityLabelledBy={labelId}
          accessibilityHint="Used only for the launch waitlist. This preview does not send it."
          aria-invalid={error ? true : undefined}
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          inputMode="email"
          keyboardType="email-address"
          onChangeText={(value) => {
            setEmail(value);
            if (error) setError(null);
            if (succeeded) setSucceeded(false);
          }}
          onSubmitEditing={onJoin}
          placeholder="you@email.com"
          placeholderTextColor="#7B938F"
          returnKeyType="go"
          style={styles.input}
          textContentType="emailAddress"
          value={email}
        />
        <Pressable
          accessibilityRole="button"
          onPress={onJoin}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
          <Text style={styles.buttonText}>Join the waitlist</Text>
        </Pressable>
      </View>
      {error ? (
        <Text nativeID={errorId} accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Text>
      ) : null}
      {succeeded ? (
        <Text accessibilityLiveRegion="polite" style={styles.success}>
          Thanks. This preview does not save or send your email. When a mailing list is connected,
          this button will add you to the launch waitlist.
        </Text>
      ) : (
        <Text style={styles.note}>
          Preview only. Your address stays in this box until you leave the page, and it is not sent
          anywhere.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 8,
    maxWidth: 640,
    width: '100%',
  },
  label: {
    color: brand.ink,
    fontFamily: Fonts?.sans,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  row: {
    alignItems: 'stretch',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  input: {
    backgroundColor: brand.white,
    borderColor: brand.navy,
    borderRadius: 14,
    borderWidth: 2,
    color: brand.ink,
    flexGrow: 1,
    flexBasis: 220,
    fontFamily: Fonts?.sans,
    fontSize: 18,
    lineHeight: 24,
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  button: {
    alignItems: 'center',
    backgroundColor: brand.ink,
    borderRadius: 14,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 22,
  },
  buttonPressed: {
    backgroundColor: '#1A3A72',
  },
  buttonText: {
    color: brand.white,
    fontFamily: Fonts?.sans,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 22,
  },
  error: {
    color: '#8C2F1B',
    fontFamily: Fonts?.sans,
    fontSize: 16,
    lineHeight: 24,
  },
  success: {
    color: brand.ink,
    fontFamily: Fonts?.sans,
    fontSize: 16,
    lineHeight: 24,
  },
  note: {
    color: brand.muted,
    fontFamily: Fonts?.sans,
    fontSize: 15,
    lineHeight: 22,
  },
});
