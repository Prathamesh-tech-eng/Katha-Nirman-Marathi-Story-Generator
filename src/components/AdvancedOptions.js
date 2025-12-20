import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { 
  GENRE_OPTIONS, 
  STYLE_OPTIONS, 
  INSPIRATION_OPTIONS, 
  WORD_LENGTH_OPTIONS, 
  CHAPTER_OPTIONS, 
  PLOT_TWIST_OPTIONS, 
  ENDING_OPTIONS,
  GEMINI_MODELS,
  DEFAULT_CHARACTER_POOL
} from '../constants';

const AdvancedOptions = ({ options, onOptionsChange }) => {
  const handleChange = (key, value) => {
    onOptionsChange({ ...options, [key]: value });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Advanced Options</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Model</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={options.model}
            onValueChange={(itemValue) => handleChange('model', itemValue)}
          >
            {GEMINI_MODELS.map((model) => (
              <Picker.Item key={model} label={model} value={model} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Genre</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={options.genre}
            onValueChange={(itemValue) => handleChange('genre', itemValue)}
          >
            <Picker.Item label="Select Genre" value="" />
            {GENRE_OPTIONS.map((genre) => (
              <Picker.Item key={genre} label={genre} value={genre} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Writing Style</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={options.writingStyle}
            onValueChange={(itemValue) => handleChange('writingStyle', itemValue)}
          >
            <Picker.Item label="Select Style" value="" />
            {STYLE_OPTIONS.map((style) => (
              <Picker.Item key={style} label={style} value={style} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Literary Inspiration</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={options.inspiration}
            onValueChange={(itemValue) => handleChange('inspiration', itemValue)}
          >
            <Picker.Item label="Select Inspiration" value="" />
            {INSPIRATION_OPTIONS.map((insp) => (
              <Picker.Item key={insp} label={insp} value={insp} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Word Length</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={options.wordLength}
            onValueChange={(itemValue) => handleChange('wordLength', itemValue)}
          >
            <Picker.Item label="Select Length" value={0} />
            {WORD_LENGTH_OPTIONS.map((opt) => (
              <Picker.Item key={opt.value} label={opt.label} value={opt.value} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Chapters</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={options.chapters}
            onValueChange={(itemValue) => handleChange('chapters', itemValue)}
          >
            {CHAPTER_OPTIONS.map((num) => (
              <Picker.Item key={num} label={num.toString()} value={num} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Plot Twist</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={options.plotTwist}
            onValueChange={(itemValue) => handleChange('plotTwist', itemValue)}
          >
            <Picker.Item label="Select Twist" value="" />
            {PLOT_TWIST_OPTIONS.map((twist) => (
              <Picker.Item key={twist} label={twist} value={twist} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Ending</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={options.ending}
            onValueChange={(itemValue) => handleChange('ending', itemValue)}
          >
            <Picker.Item label="Select Ending" value="" />
            {ENDING_OPTIONS.map((ending) => (
              <Picker.Item key={ending} label={ending} value={ending} />
            ))}
          </Picker>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Characters (Edit as needed)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={options.characters}
          onChangeText={(text) => handleChange('characters', text)}
          placeholder="Enter character names..."
          multiline
          numberOfLines={4}
        />
        <Text style={styles.hint}>Default pool: {DEFAULT_CHARACTER_POOL.join(', ')}</Text>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Location</Text>
        <TextInput
          style={styles.input}
          value={options.location}
          onChangeText={(text) => handleChange('location', text)}
          placeholder="Story setting (e.g., Pune, Konkan)"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
    color: '#555',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 8,
    fontSize: 16,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
  },
  hint: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
});

export default AdvancedOptions;
