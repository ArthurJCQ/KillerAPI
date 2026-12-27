import { useRef, useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  type TextInputInstance,
} from 'react-native';

import { COLORS } from '@/constants/theme';
import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { trackEvent } from '@/utils/analytics';

import { useCreateMission } from '../hooks/use-create-mission';

export function CreateMissionSection() {
  const [newMissionContent, setNewMissionContent] = useState('');
  const textInputRef = useRef<TextInputInstance>(null);
  const { handleError } = useErrorHandler();
  const createMission = useCreateMission();
  const { t } = useTranslation();

  const handleCreateMission = () => {
    trackEvent.track('Mission Created', {
      missionContent: newMissionContent.trim(),
    });

    createMission.mutate(
      { content: newMissionContent.trim() },
      { onError: handleError, onSuccess: () => setNewMissionContent('') },
    );
  };

  return (
    <View style={styles.createMissionSection}>
      <Text style={styles.sectionTitle}>
        {t('pending_room.missions.add_new')}
      </Text>
      <Text style={styles.sectionDescription}>
        {t('pending_room.missions.add_new_description')}
      </Text>

      <View style={styles.inputContainer}>
        <TextInput
          ref={textInputRef}
          style={styles.textInput}
          value={newMissionContent}
          onChangeText={setNewMissionContent}
          multiline
          numberOfLines={2}
          textAlignVertical="top"
          maxLength={100}
          testID="new-mission-input"
        />
      </View>

      <Button
        color="primary"
        onPress={handleCreateMission}
        text={t('pending_room.missions.add_button')}
        disabled={!newMissionContent.trim() || createMission.isPending}
        isLoading={createMission.isPending}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  createMissionSection: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 10,
  },
  textInput: {
    backgroundColor: COLORS.primaryBackgroundColor,
    borderWidth: 1,
    borderColor: COLORS.inputBorderColor,
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
    color: COLORS.textPrimaryColor,
    minHeight: 40,
  },
});
