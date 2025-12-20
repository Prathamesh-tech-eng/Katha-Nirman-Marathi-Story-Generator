import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, ScrollView, Switch, ActivityIndicator, Alert, SafeAreaView, StatusBar } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import AdvancedOptions from './src/components/AdvancedOptions';
import { generateStory } from './src/services/storyGenerator';
import { DEFAULT_CHARACTER_POOL, GEMINI_MODELS } from './src/constants';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [isAdvanced, setIsAdvanced] = useState(false);
  const [advancedOptions, setAdvancedOptions] = useState({
    model: GEMINI_MODELS[0],
    genre: '',
    writingStyle: '',
    inspiration: '',
    wordLength: 2000,
    chapters: 2,
    plotTwist: '',
    ending: '',
    characters: DEFAULT_CHARACTER_POOL.join(', '),
    location: ''
  });
  const [generatedStory, setGeneratedStory] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!inputText.trim()) {
      Alert.alert('Input Required', 'Please enter a transcript or description.');
      return;
    }

    setIsLoading(true);
    setGeneratedStory('');

    try {
      const story = await generateStory(inputText, isAdvanced ? advancedOptions : null);
      setGeneratedStory(story);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate story. Please try again.');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(generatedStory);
    Alert.alert('Copied', 'Story copied to clipboard!');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Katha: Marathi Story Generator</Text>
        
        <View style={styles.section}>
          <Text style={styles.label}>Paste Transcript or Description:</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={6}
            placeholder="Enter text here..."
            value={inputText}
            onChangeText={setInputText}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.toggleContainer}>
          <Text style={styles.toggleLabel}>Advanced Mode</Text>
          <Switch
            value={isAdvanced}
            onValueChange={setIsAdvanced}
          />
        </View>

        {isAdvanced && (
          <AdvancedOptions 
            options={advancedOptions} 
            onOptionsChange={setAdvancedOptions} 
          />
        )}

        <View style={styles.buttonContainer}>
          <Button 
            title={isLoading ? "Generating..." : "Generate Story"} 
            onPress={handleGenerate} 
            disabled={isLoading}
          />
        </View>

        {isLoading && <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />}

        {generatedStory ? (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Generated Story (Marathi):</Text>
            <Text style={styles.storyText}>{generatedStory}</Text>
            <View style={styles.copyButtonContainer}>
              <Button title="Copy Story" onPress={copyToClipboard} color="#2980b9" />
            </View>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2c3e50',
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    minHeight: 120,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  toggleLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  buttonContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  loader: {
    marginTop: 20,
  },
  resultContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#e8f4f8',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#bce0fd',
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2980b9',
  },
  storyText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#2c3e50',
  },
  copyButtonContainer: {
    marginTop: 15,
  },
});
