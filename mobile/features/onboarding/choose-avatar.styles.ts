import { Dimensions, StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const PADDING = 20;
const GAP = 10;
const COLUMNS = 3;
const AVATAR_WIDTH =
  (SCREEN_WIDTH - PADDING * 2 - GAP * (COLUMNS - 1)) / COLUMNS;

export const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  view: {
    flex: 1,
    paddingHorizontal: PADDING,
    paddingVertical: 20,
    marginTop: -10,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GAP,
    justifyContent: 'space-between',
  },
  avatarCard: {
    width: AVATAR_WIDTH,
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 10,
    padding: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  avatarCardSelected: {
    borderColor: COLORS.greenColor,
    backgroundColor: COLORS.greenColor + '20',
  },
  avatarImageContainer: {
    width: AVATAR_WIDTH - 32,
    height: AVATAR_WIDTH - 32,
    borderRadius: 12,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
  },
  avatarNameSelected: {
    color: COLORS.greenColor,
  },
  buttonContainer: {
    padding: PADDING,
    paddingBottom: 10,
    backgroundColor: COLORS.primaryBackgroundColor,
    gap: 12,
  },
});
