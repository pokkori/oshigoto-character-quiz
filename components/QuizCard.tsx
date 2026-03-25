import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { QuizQuestion, QuizOption } from '../constants/quizQuestions';
import { COLORS } from '../constants/colors';

interface QuizCardProps {
  question: QuizQuestion;
  onSelect: (option: QuizOption) => void;
  selectedIndex?: number;
}

export function QuizCard({ question, onSelect, selectedIndex }: QuizCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.questionNumber}>Q{question.id}</Text>
      <Text style={styles.questionText}>{question.text}</Text>
      <View style={styles.optionsContainer}>
        {question.options.map((option, index) => {
          const isSelected = selectedIndex === index;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.optionButton, isSelected && styles.optionButtonSelected]}
              onPress={() => onSelect(option)}
              accessibilityRole="button"
              accessibilityLabel={`選択肢${index + 1}: ${option.label}`}
              accessibilityState={{ selected: isSelected }}
              activeOpacity={0.75}
            >
              <View style={[styles.optionIndicator, isSelected && styles.optionIndicatorSelected]}>
                <Text style={[styles.optionLetter, isSelected && styles.optionLetterSelected]}>
                  {index === 0 ? 'A' : 'B'}
                </Text>
              </View>
              <Text style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.glassBackground,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: 20,
    padding: 24,
    gap: 20,
  },
  questionNumber: {
    color: '#F59E0B',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
  },
  questionText: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 28,
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    padding: 16,
    minHeight: 64,
    gap: 14,
  },
  optionButtonSelected: {
    backgroundColor: 'rgba(245,158,11,0.2)',
    borderColor: '#F59E0B',
  },
  optionIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIndicatorSelected: {
    backgroundColor: '#F59E0B',
  },
  optionLetter: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '700',
  },
  optionLetterSelected: {
    color: '#1F2937',
  },
  optionLabel: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },
  optionLabelSelected: {
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
});
