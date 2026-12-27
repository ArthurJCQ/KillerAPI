import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { COLORS } from '@/constants/theme';
import { useTranslation } from '@/locales/translate';
import { LOCALE_STORAGE_KEY } from '@/utils/translate';

interface LanguageSelectorProps {
  customStyle?: object;
}

export function LanguageSelector({ customStyle }: LanguageSelectorProps) {
  const { t, i18n } = useTranslation();

  const handleChangeLanguage = async (language: 'fr' | 'en') => {
    i18n.changeLanguage(language);
    await AsyncStorage.setItem(LOCALE_STORAGE_KEY, language);
  };

  return (
    <View style={[styles.container, customStyle]}>
      <Text style={styles.description}>
        {t('settings.language_description')}
      </Text>
      <View style={styles.languageButtons}>
        <TouchableOpacity
          style={[
            styles.languageButton,
            i18n.language === 'fr' && styles.languageButtonActive,
          ]}
          onPress={() => handleChangeLanguage('fr')}
        >
          <Text
            style={[
              styles.languageButtonText,
              i18n.language === 'fr' && styles.languageButtonTextActive,
            ]}
          >
            🇫🇷 Français
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.languageButton,
            i18n.language === 'en' && styles.languageButtonActive,
          ]}
          onPress={() => handleChangeLanguage('en')}
        >
          <Text
            style={[
              styles.languageButtonText,
              i18n.language === 'en' && styles.languageButtonTextActive,
            ]}
          >
            🇬🇧 English
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  description: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
  },
  languageButtons: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  languageButton: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  languageButtonActive: {
    borderColor: COLORS.greenColor,
    backgroundColor: COLORS.greenColor + '20',
  },
  languageButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondaryColor,
  },
  languageButtonTextActive: {
    color: COLORS.greenColor,
  },
});
