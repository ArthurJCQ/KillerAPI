import { View, StyleSheet, ScrollView, Text } from 'react-native';

import { Header } from '@/shared/components/Header';
import { COLORS } from '@/shared/constants/theme';

export function Rules() {
  return (
    <View style={styles.content}>
      <Header title="Règles du jeu" showBackButton />
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.view}>
          {/* Objective */}
          <View style={styles.ruleSection}>
            <Text style={styles.ruleEmoji}>🎯</Text>
            <Text style={styles.ruleTitle}>Objectif du jeu</Text>
            <Text style={styles.ruleDescription}>
              Être le dernier joueur en vie en éliminant vos cibles de manière
              discrète tout en évitant d'être éliminé vous-même.
            </Text>
          </View>

          {/* Setup */}
          <View style={styles.ruleSection}>
            <Text style={styles.ruleEmoji}>⚙️</Text>
            <Text style={styles.ruleTitle}>Mise en place</Text>
            <View style={styles.stepsList}>
              <View style={styles.step}>
                <Text style={styles.stepNumber}>1</Text>
                <Text style={styles.stepText}>
                  Un joueur crée une partie et choisit le mode de jeu
                </Text>
              </View>
              <View style={styles.step}>
                <Text style={styles.stepNumber}>2</Text>
                <Text style={styles.stepText}>
                  Les autres joueurs rejoignent avec le code de la partie
                </Text>
              </View>
              <View style={styles.step}>
                <Text style={styles.stepNumber}>3</Text>
                <Text style={styles.stepText}>
                  Les missions sont créées selon le mode choisi
                </Text>
              </View>
              <View style={styles.step}>
                <Text style={styles.stepNumber}>4</Text>
                <Text style={styles.stepText}>
                  Le créateur lance la partie quand tout est prêt
                </Text>
              </View>
            </View>
          </View>

          {/* How to play */}
          <View style={styles.ruleSection}>
            <Text style={styles.ruleEmoji}>🎮</Text>
            <Text style={styles.ruleTitle}>Déroulement du jeu</Text>
            <View style={styles.bulletList}>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.bulletText}>
                  Chaque joueur reçoit une cible secrète et une mission
                </Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.bulletText}>
                  Vous devez accomplir votre mission sur votre cible sans être vu
                </Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.bulletText}>
                  Une fois la mission accomplie, validez l'élimination dans l'app
                </Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.bulletText}>
                  Votre cible valide ou rejette l'élimination
                </Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.bulletText}>
                  Si validé, vous héritez de la cible de votre victime
                </Text>
              </View>
            </View>
          </View>

          {/* Elimination */}
          <View style={styles.ruleSection}>
            <Text style={styles.ruleEmoji}>💀</Text>
            <Text style={styles.ruleTitle}>Élimination</Text>
            <Text style={styles.ruleDescription}>
              Pour éliminer votre cible, vous devez accomplir la mission qui vous
              a été assignée. L'élimination doit être discrète : personne d'autre
              que votre cible ne doit vous voir accomplir la mission.
            </Text>
            <View style={styles.warningBox}>
              <Text style={styles.warningText}>
                ⚠️ Si quelqu'un vous voit accomplir votre mission, votre cible
                peut rejeter l'élimination !
              </Text>
            </View>
          </View>

          {/* Validation */}
          <View style={styles.ruleSection}>
            <Text style={styles.ruleEmoji}>✓</Text>
            <Text style={styles.ruleTitle}>Validation</Text>
            <Text style={styles.ruleDescription}>
              Après avoir accompli votre mission, cliquez sur "Demander
              validation" dans l'app. Votre cible reçoit une notification et peut :
            </Text>
            <View style={styles.bulletList}>
              <View style={styles.bulletItem}>
                <Text style={styles.validIcon}>✓</Text>
                <Text style={styles.bulletText}>
                  Accepter : Vous êtes éliminé et votre assassin prend votre cible
                </Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.rejectIcon}>✗</Text>
                <Text style={styles.bulletText}>
                  Refuser : Si la mission n'a pas été accomplie discrètement
                </Text>
              </View>
            </View>
          </View>

          {/* Game modes */}
          <View style={styles.ruleSection}>
            <Text style={styles.ruleEmoji}>🎲</Text>
            <Text style={styles.ruleTitle}>Modes de jeu</Text>
            
            <View style={styles.modeBox}>
              <Text style={styles.modeTitle}>👑 Maître de Jeu</Text>
              <Text style={styles.modeDescription}>
                Un seul joueur (généralement le créateur) crée toutes les missions
                pour tous les joueurs. Idéal pour une expérience coordonnée.
              </Text>
            </View>

            <View style={styles.modeBox}>
              <Text style={styles.modeTitle}>⚔️ Chacun pour Soi</Text>
              <Text style={styles.modeDescription}>
                Chaque joueur crée ses propres missions (minimum 3). Plus
                d'autonomie et de variété.
              </Text>
            </View>
          </View>

          {/* Victory */}
          <View style={styles.ruleSection}>
            <Text style={styles.ruleEmoji}>🏆</Text>
            <Text style={styles.ruleTitle}>Victoire</Text>
            <Text style={styles.ruleDescription}>
              La partie se termine lorsqu'il ne reste qu'un seul joueur en vie.
              Ce joueur est déclaré vainqueur !
            </Text>
          </View>

          {/* Tips */}
          <View style={[styles.ruleSection, styles.tipsSection]}>
            <Text style={styles.ruleEmoji}>💡</Text>
            <Text style={styles.ruleTitle}>Conseils</Text>
            <View style={styles.bulletList}>
              <View style={styles.bulletItem}>
                <Text style={styles.tipIcon}>•</Text>
                <Text style={styles.bulletText}>
                  Soyez patient et attendez le bon moment
                </Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.tipIcon}>•</Text>
                <Text style={styles.bulletText}>
                  Restez attentif aux comportements suspects
                </Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.tipIcon}>•</Text>
                <Text style={styles.bulletText}>
                  Ne révélez jamais votre cible ou votre mission
                </Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.tipIcon}>•</Text>
                <Text style={styles.bulletText}>
                  Créez des missions amusantes mais réalisables
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  view: {
    flex: 1,
    paddingHorizontal: 20,
  },
  ruleSection: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  tipsSection: {
    backgroundColor: COLORS.buttonPrimaryColor + '15',
    borderWidth: 1,
    borderColor: COLORS.buttonPrimaryColor + '40',
  },
  ruleEmoji: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 12,
  },
  ruleTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 12,
  },
  ruleDescription: {
    fontSize: 15,
    color: COLORS.textSecondaryColor,
    lineHeight: 22,
    textAlign: 'center',
  },
  stepsList: {
    gap: 12,
    marginTop: 12,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  stepNumber: {
    backgroundColor: COLORS.buttonPrimaryColor,
    color: COLORS.buttonPrimaryTextColor,
    width: 24,
    height: 24,
    borderRadius: 12,
    textAlign: 'center',
    lineHeight: 24,
    fontSize: 14,
    fontWeight: '700',
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
  bulletList: {
    gap: 12,
    marginTop: 12,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  bullet: {
    fontSize: 16,
    color: COLORS.buttonPrimaryColor,
    fontWeight: '700',
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
  validIcon: {
    fontSize: 16,
    color: COLORS.buttonPrimaryColor,
    fontWeight: '700',
  },
  rejectIcon: {
    fontSize: 16,
    color: COLORS.errorColor,
    fontWeight: '700',
  },
  tipIcon: {
    fontSize: 16,
    color: COLORS.buttonPrimaryColor,
    fontWeight: '700',
  },
  warningBox: {
    backgroundColor: COLORS.errorColor + '20',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
  },
  warningText: {
    fontSize: 14,
    color: COLORS.textPrimaryColor,
    lineHeight: 20,
    textAlign: 'center',
  },
  modeBox: {
    backgroundColor: COLORS.primaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  modeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 8,
  },
  modeDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
});

