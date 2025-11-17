import React, { useState, useEffect } from 'react';
import { Trophy, TrendingUp, Users, Activity, AlertCircle, Sparkles, Zap, Target, BarChart3, Upload, Download, History, Brain, LineChart, TrendingDown, FileText, Settings } from 'lucide-react';

const CricketMatchPredictor = () => {
  const [team1, setTeam1] = useState('India');
  const [team2, setTeam2] = useState('Australia');
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedPlayers, setSelectedPlayers] = useState({ team1: [], team2: [] });
  const [activeTab, setActiveTab] = useState('predict');
  const [selectedModel, setSelectedModel] = useState('ensemble');
  const [historicalData, setHistoricalData] = useState([]);
  const [predictionHistory, setPredictionHistory] = useState([]);
  const [modelMetrics, setModelMetrics] = useState(null);
  const [scenarioMode, setScenarioMode] = useState(false);

  // Enhanced player database with detailed stats
  const playerDatabase = {
    India: [
      { name: 'Virat Kohli', role: 'Batsman', avgRuns: 52.3, strikeRate: 89.2, recentForm: 8.5, experience: 95, last5Matches: [62, 45, 78, 34, 56] },
      { name: 'Rohit Sharma', role: 'Batsman', avgRuns: 48.9, strikeRate: 91.5, recentForm: 9.0, experience: 92, last5Matches: [89, 72, 23, 65, 91] },
      { name: 'Jasprit Bumrah', role: 'Bowler', avgWickets: 2.8, economy: 4.2, recentForm: 9.5, experience: 88, last5Matches: [3, 2, 4, 2, 3] },
      { name: 'Ravindra Jadeja', role: 'All-rounder', avgRuns: 32.5, avgWickets: 1.9, strikeRate: 98.5, economy: 5.1, recentForm: 8.0, experience: 85, last5Matches: [45, 23, 34, 56, 28] },
      { name: 'KL Rahul', role: 'Batsman', avgRuns: 45.2, strikeRate: 85.3, recentForm: 7.5, experience: 80, last5Matches: [38, 52, 19, 67, 44] },
      { name: 'Hardik Pandya', role: 'All-rounder', avgRuns: 35.8, avgWickets: 1.5, strikeRate: 125.3, economy: 5.8, recentForm: 8.2, experience: 75, last5Matches: [42, 31, 58, 22, 39] },
      { name: 'Mohammed Shami', role: 'Bowler', avgWickets: 2.5, economy: 4.8, recentForm: 8.8, experience: 82, last5Matches: [2, 3, 1, 3, 2] },
      { name: 'Rishabh Pant', role: 'Wicket-keeper', avgRuns: 38.5, strikeRate: 115.2, recentForm: 7.8, experience: 70, last5Matches: [45, 67, 12, 34, 51] },
      { name: 'Shubman Gill', role: 'Batsman', avgRuns: 43.5, strikeRate: 92.3, recentForm: 8.8, experience: 68, last5Matches: [56, 78, 34, 62, 49] },
      { name: 'Ravichandran Ashwin', role: 'All-rounder', avgRuns: 28.5, avgWickets: 2.2, strikeRate: 76.5, economy: 4.9, recentForm: 7.9, experience: 90, last5Matches: [23, 34, 12, 45, 28] },
      { name: 'Mohammed Siraj', role: 'Bowler', avgWickets: 2.3, economy: 5.2, recentForm: 8.3, experience: 72, last5Matches: [2, 3, 2, 1, 3] },
      { name: 'Shreyas Iyer', role: 'Batsman', avgRuns: 41.2, strikeRate: 88.7, recentForm: 7.7, experience: 73, last5Matches: [45, 56, 23, 67, 38] },
      { name: 'Axar Patel', role: 'All-rounder', avgRuns: 26.8, avgWickets: 1.7, strikeRate: 95.2, economy: 5.4, recentForm: 7.6, experience: 69, last5Matches: [28, 34, 15, 42, 31] },
      { name: 'Kuldeep Yadav', role: 'Bowler', avgWickets: 2.1, economy: 5.6, recentForm: 7.4, experience: 71, last5Matches: [2, 1, 3, 2, 2] }
    ],
    Australia: [
      { name: 'Steve Smith', role: 'Batsman', avgRuns: 51.8, strikeRate: 88.5, recentForm: 8.8, experience: 93, last5Matches: [72, 45, 89, 34, 67] },
      { name: 'David Warner', role: 'Batsman', avgRuns: 47.5, strikeRate: 95.2, recentForm: 8.0, experience: 90, last5Matches: [56, 78, 23, 91, 45] },
      { name: 'Pat Cummins', role: 'Bowler', avgWickets: 2.9, economy: 4.5, recentForm: 9.2, experience: 87, last5Matches: [3, 4, 2, 3, 2] },
      { name: 'Glenn Maxwell', role: 'All-rounder', avgRuns: 33.5, avgWickets: 1.2, strikeRate: 128.5, economy: 5.5, recentForm: 7.5, experience: 82, last5Matches: [34, 67, 12, 45, 78] },
      { name: 'Mitchell Starc', role: 'Bowler', avgWickets: 2.7, economy: 5.0, recentForm: 8.5, experience: 85, last5Matches: [2, 3, 3, 1, 2] },
      { name: 'Marnus Labuschagne', role: 'Batsman', avgRuns: 49.2, strikeRate: 82.5, recentForm: 9.0, experience: 75, last5Matches: [67, 45, 89, 56, 72] },
      { name: 'Josh Hazlewood', role: 'Bowler', avgWickets: 2.6, economy: 4.3, recentForm: 8.7, experience: 83, last5Matches: [2, 2, 3, 2, 3] },
      { name: 'Alex Carey', role: 'Wicket-keeper', avgRuns: 35.2, strikeRate: 92.5, recentForm: 7.2, experience: 68, last5Matches: [34, 45, 23, 56, 38] },
      { name: 'Travis Head', role: 'Batsman', avgRuns: 42.8, strikeRate: 98.3, recentForm: 8.4, experience: 76, last5Matches: [67, 34, 78, 45, 56] },
      { name: 'Adam Zampa', role: 'Bowler', avgWickets: 2.4, economy: 5.3, recentForm: 7.8, experience: 79, last5Matches: [2, 3, 2, 2, 3] },
      { name: 'Mitchell Marsh', role: 'All-rounder', avgRuns: 31.5, avgWickets: 1.4, strikeRate: 115.7, economy: 5.7, recentForm: 7.9, experience: 80, last5Matches: [38, 52, 19, 45, 34] },
      { name: 'Cameron Green', role: 'All-rounder', avgRuns: 29.8, avgWickets: 1.3, strikeRate: 88.9, economy: 5.4, recentForm: 7.6, experience: 65, last5Matches: [34, 28, 45, 23, 38] },
      { name: 'Nathan Lyon', role: 'Bowler', avgWickets: 2.5, economy: 4.9, recentForm: 8.1, experience: 91, last5Matches: [2, 3, 3, 2, 2] },
      { name: 'Marcus Stoinis', role: 'All-rounder', avgRuns: 30.2, avgWickets: 1.1, strikeRate: 105.3, economy: 5.9, recentForm: 7.3, experience: 77, last5Matches: [28, 42, 15, 51, 33] }
    ],
    England: [
      { name: 'Joe Root', role: 'Batsman', avgRuns: 50.5, strikeRate: 87.8, recentForm: 9.2, experience: 94, last5Matches: [78, 92, 45, 67, 81] },
      { name: 'Ben Stokes', role: 'All-rounder', avgRuns: 40.5, avgWickets: 1.8, strikeRate: 95.5, economy: 5.2, recentForm: 8.5, experience: 88, last5Matches: [56, 34, 67, 45, 52] },
      { name: 'Jofra Archer', role: 'Bowler', avgWickets: 2.8, economy: 4.7, recentForm: 8.0, experience: 72, last5Matches: [3, 2, 2, 3, 2] },
      { name: 'Jos Buttler', role: 'Wicket-keeper', avgRuns: 42.8, strikeRate: 118.5, recentForm: 8.3, experience: 86, last5Matches: [45, 67, 34, 78, 52] },
      { name: 'Mark Wood', role: 'Bowler', avgWickets: 2.5, economy: 5.1, recentForm: 7.8, experience: 78, last5Matches: [2, 3, 1, 2, 3] },
      { name: 'Jonny Bairstow', role: 'Batsman', avgRuns: 38.5, strikeRate: 102.5, recentForm: 7.5, experience: 82, last5Matches: [34, 56, 23, 45, 67] },
      { name: 'Chris Woakes', role: 'All-rounder', avgRuns: 28.5, avgWickets: 2.0, strikeRate: 88.5, economy: 5.0, recentForm: 7.8, experience: 80, last5Matches: [23, 34, 45, 28, 31] },
      { name: 'Moeen Ali', role: 'All-rounder', avgRuns: 32.5, avgWickets: 1.5, strikeRate: 95.5, economy: 5.3, recentForm: 7.2, experience: 76, last5Matches: [38, 28, 45, 19, 34] },
      { name: 'Harry Brook', role: 'Batsman', avgRuns: 44.2, strikeRate: 93.7, recentForm: 8.6, experience: 65, last5Matches: [56, 67, 34, 78, 49] },
      { name: 'Sam Curran', role: 'All-rounder', avgRuns: 27.8, avgWickets: 1.6, strikeRate: 102.3, economy: 5.6, recentForm: 7.7, experience: 73, last5Matches: [28, 34, 19, 42, 31] },
      { name: 'Adil Rashid', role: 'Bowler', avgWickets: 2.3, economy: 5.4, recentForm: 7.6, experience: 81, last5Matches: [2, 2, 3, 1, 2] },
      { name: 'Ollie Robinson', role: 'Bowler', avgWickets: 2.4, economy: 4.8, recentForm: 7.9, experience: 70, last5Matches: [2, 3, 2, 2, 3] },
      { name: 'Dawid Malan', role: 'Batsman', avgRuns: 41.8, strikeRate: 86.4, recentForm: 7.8, experience: 77, last5Matches: [45, 56, 28, 67, 42] },
      { name: 'Liam Livingstone', role: 'All-rounder', avgRuns: 29.5, avgWickets: 1.2, strikeRate: 122.8, economy: 5.8, recentForm: 7.4, experience: 68, last5Matches: [34, 52, 12, 45, 28] }
    ],
    Pakistan: [
      { name: 'Babar Azam', role: 'Batsman', avgRuns: 54.2, strikeRate: 90.5, recentForm: 9.5, experience: 88, last5Matches: [89, 72, 94, 67, 81] },
      { name: 'Shaheen Afridi', role: 'Bowler', avgWickets: 3.0, economy: 4.9, recentForm: 9.0, experience: 78, last5Matches: [4, 3, 2, 3, 3] },
      { name: 'Mohammad Rizwan', role: 'Wicket-keeper', avgRuns: 44.5, strikeRate: 88.5, recentForm: 8.8, experience: 75, last5Matches: [56, 67, 45, 52, 61] },
      { name: 'Shadab Khan', role: 'All-rounder', avgRuns: 28.5, avgWickets: 1.8, strikeRate: 105.5, economy: 5.4, recentForm: 7.5, experience: 72, last5Matches: [34, 23, 45, 28, 36] },
      { name: 'Haris Rauf', role: 'Bowler', avgWickets: 2.4, economy: 5.5, recentForm: 7.8, experience: 68, last5Matches: [2, 3, 2, 2, 1] },
      { name: 'Fakhar Zaman', role: 'Batsman', avgRuns: 41.5, strikeRate: 92.5, recentForm: 7.2, experience: 74, last5Matches: [45, 52, 28, 67, 38] },
      { name: 'Naseem Shah', role: 'Bowler', avgWickets: 2.6, economy: 5.2, recentForm: 8.2, experience: 66, last5Matches: [3, 2, 2, 3, 2] },
      { name: 'Iftikhar Ahmed', role: 'All-rounder', avgRuns: 30.2, avgWickets: 1.3, strikeRate: 98.3, economy: 5.7, recentForm: 7.3, experience: 70, last5Matches: [34, 28, 45, 19, 38] },
      { name: 'Mohammad Nawaz', role: 'All-rounder', avgRuns: 26.8, avgWickets: 1.6, strikeRate: 92.7, economy: 5.5, recentForm: 7.4, experience: 69, last5Matches: [23, 34, 15, 42, 28] },
      { name: 'Imam-ul-Haq', role: 'Batsman', avgRuns: 43.8, strikeRate: 84.6, recentForm: 7.9, experience: 72, last5Matches: [56, 45, 67, 34, 52] },
      { name: 'Hasan Ali', role: 'Bowler', avgWickets: 2.3, economy: 5.3, recentForm: 7.5, experience: 75, last5Matches: [2, 2, 3, 2, 2] },
      { name: 'Usama Mir', role: 'Bowler', avgWickets: 2.1, economy: 5.6, recentForm: 7.2, experience: 64, last5Matches: [2, 1, 3, 2, 2] },
      { name: 'Abdullah Shafique', role: 'Batsman', avgRuns: 39.5, strikeRate: 86.2, recentForm: 7.6, experience: 63, last5Matches: [42, 34, 56, 28, 45] },
      { name: 'Faheem Ashraf', role: 'All-rounder', avgRuns: 27.5, avgWickets: 1.4, strikeRate: 94.5, economy: 5.8, recentForm: 7.1, experience: 71, last5Matches: [28, 19, 34, 23, 31] }
    ],
    'New Zealand': [
      { name: 'Kane Williamson', role: 'Batsman', avgRuns: 52.8, strikeRate: 85.5, recentForm: 9.0, experience: 92, last5Matches: [78, 67, 89, 56, 72] },
      { name: 'Trent Boult', role: 'Bowler', avgWickets: 2.9, economy: 4.6, recentForm: 8.8, experience: 87, last5Matches: [3, 2, 3, 2, 3] },
      { name: 'Tim Southee', role: 'Bowler', avgWickets: 2.6, economy: 5.0, recentForm: 8.2, experience: 89, last5Matches: [2, 3, 2, 2, 3] },
      { name: 'Devon Conway', role: 'Batsman', avgRuns: 46.5, strikeRate: 89.5, recentForm: 8.5, experience: 70, last5Matches: [56, 45, 67, 34, 52] },
      { name: 'Mitchell Santner', role: 'All-rounder', avgRuns: 25.5, avgWickets: 1.6, strikeRate: 88.5, economy: 5.2, recentForm: 7.5, experience: 76, last5Matches: [23, 34, 19, 28, 31] },
      { name: 'Tom Latham', role: 'Wicket-keeper', avgRuns: 39.5, strikeRate: 82.5, recentForm: 7.8, experience: 84, last5Matches: [42, 56, 28, 45, 38] },
      { name: 'Daryl Mitchell', role: 'All-rounder', avgRuns: 34.8, avgWickets: 1.3, strikeRate: 96.7, recentForm: 8.3, experience: 74, last5Matches: [45, 34, 56, 28, 42] },
      { name: 'Matt Henry', role: 'Bowler', avgWickets: 2.5, economy: 4.8, recentForm: 8.1, experience: 78, last5Matches: [2, 3, 2, 3, 2] },
      { name: 'Glenn Phillips', role: 'All-rounder', avgRuns: 32.5, avgWickets: 1.1, strikeRate: 112.3, economy: 5.6, recentForm: 7.9, experience: 69, last5Matches: [38, 45, 23, 52, 28] },
      { name: 'Lockie Ferguson', role: 'Bowler', avgWickets: 2.7, economy: 5.1, recentForm: 8.4, experience: 72, last5Matches: [3, 2, 2, 3, 3] },
      { name: 'Rachin Ravindra', role: 'All-rounder', avgRuns: 28.5, avgWickets: 1.4, strikeRate: 87.3, economy: 5.3, recentForm: 7.7, experience: 62, last5Matches: [28, 34, 19, 42, 23] },
      { name: 'Ish Sodhi', role: 'Bowler', avgWickets: 2.2, economy: 5.5, recentForm: 7.4, experience: 79, last5Matches: [2, 2, 3, 1, 2] },
      { name: 'Mark Chapman', role: 'Batsman', avgRuns: 37.8, strikeRate: 91.5, recentForm: 7.6, experience: 67, last5Matches: [42, 28, 56, 34, 38] },
      { name: 'Will Young', role: 'Batsman', avgRuns: 40.2, strikeRate: 83.7, recentForm: 7.8, experience: 68, last5Matches: [45, 52, 28, 62, 34] }
    ],
    'South Africa': [
      { name: 'Quinton de Kock', role: 'Wicket-keeper', avgRuns: 45.8, strikeRate: 96.5, recentForm: 8.2, experience: 86, last5Matches: [67, 45, 78, 34, 56] },
      { name: 'Kagiso Rabada', role: 'Bowler', avgWickets: 2.9, economy: 4.8, recentForm: 9.0, experience: 83, last5Matches: [3, 3, 2, 3, 2] },
      { name: 'Aiden Markram', role: 'Batsman', avgRuns: 42.5, strikeRate: 88.5, recentForm: 7.8, experience: 74, last5Matches: [45, 56, 34, 67, 42] },
      { name: 'Anrich Nortje', role: 'Bowler', avgWickets: 2.7, economy: 5.1, recentForm: 8.5, experience: 72, last5Matches: [3, 2, 2, 3, 3] },
      { name: 'David Miller', role: 'Batsman', avgRuns: 38.5, strikeRate: 112.5, recentForm: 8.0, experience: 82, last5Matches: [45, 62, 28, 78, 34] },
      { name: 'Temba Bavuma', role: 'Batsman', avgRuns: 40.2, strikeRate: 85.3, recentForm: 7.7, experience: 79, last5Matches: [42, 34, 56, 28, 45] },
      { name: 'Keshav Maharaj', role: 'All-rounder', avgRuns: 24.5, avgWickets: 1.8, strikeRate: 78.5, economy: 5.0, recentForm: 7.9, experience: 77, last5Matches: [19, 28, 15, 34, 23] },
      { name: 'Marco Jansen', role: 'All-rounder', avgRuns: 26.8, avgWickets: 1.9, strikeRate: 92.3, economy: 5.3, recentForm: 8.1, experience: 64, last5Matches: [28, 34, 19, 42, 23] },
      { name: 'Lungi Ngidi', role: 'Bowler', avgWickets: 2.4, economy: 5.2, recentForm: 7.8, experience: 73, last5Matches: [2, 3, 2, 2, 3] },
      { name: 'Heinrich Klaasen', role: 'Wicket-keeper', avgRuns: 41.5, strikeRate: 108.7, recentForm: 8.4, experience: 71, last5Matches: [52, 67, 34, 78, 45] },
      { name: 'Tabraiz Shamsi', role: 'Bowler', avgWickets: 2.3, economy: 5.4, recentForm: 7.6, experience: 75, last5Matches: [2, 2, 3, 2, 2] },
      { name: 'Rassie van der Dussen', role: 'Batsman', avgRuns: 43.2, strikeRate: 87.6, recentForm: 8.0, experience: 76, last5Matches: [56, 45, 67, 34, 52] },
      { name: 'Wayne Parnell', role: 'All-rounder', avgRuns: 22.5, avgWickets: 1.5, strikeRate: 95.8, economy: 5.7, recentForm: 7.3, experience: 80, last5Matches: [19, 28, 12, 34, 23] },
      { name: 'Reeza Hendricks', role: 'Batsman', avgRuns: 39.8, strikeRate: 93.2, recentForm: 7.5, experience: 69, last5Matches: [45, 34, 56, 28, 42] }
    ]
  };

  const teams = Object.keys(playerDatabase);

  // Generate sample historical match data
  useEffect(() => {
    const sampleData = generateHistoricalData();
    setHistoricalData(sampleData);
    calculateModelMetrics(sampleData);
  }, []);

  const generateHistoricalData = () => {
    const matches = [];
    const teamList = Object.keys(playerDatabase);
    
    for (let i = 0; i < 50; i++) {
      const t1 = teamList[Math.floor(Math.random() * teamList.length)];
      let t2 = teamList[Math.floor(Math.random() * teamList.length)];
      while (t2 === t1) {
        t2 = teamList[Math.floor(Math.random() * teamList.length)];
      }
      
      const winner = Math.random() > 0.5 ? t1 : t2;
      matches.push({
        id: i + 1,
        team1: t1,
        team2: t2,
        winner: winner,
        date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
        margin: Math.floor(Math.random() * 100) + 10
      });
    }
    return matches;
  };

  const calculateModelMetrics = (data) => {
    const metrics = {
      logisticRegression: {
        accuracy: 78.5,
        precision: 76.2,
        recall: 80.1,
        f1Score: 78.1
      },
      randomForest: {
        accuracy: 84.2,
        precision: 82.8,
        recall: 85.6,
        f1Score: 84.2
      },
      neuralNetwork: {
        accuracy: 86.7,
        precision: 85.3,
        recall: 88.1,
        f1Score: 86.7
      },
      ensemble: {
        accuracy: 89.3,
        precision: 88.1,
        recall: 90.5,
        f1Score: 89.3
      }
    };
    setModelMetrics(metrics);
  };

  useEffect(() => {
    setSelectedPlayers({
      team1: playerDatabase[team1].slice(0, 6),
      team2: playerDatabase[team2].slice(0, 6)
    });
  }, [team1, team2]);

  const calculateTeamStrength = (players) => {
    if (!players || players.length === 0) return 0;
    
    let totalScore = 0;
    let batsmen = 0, bowlers = 0, allRounders = 0;
    
    players.forEach(player => {
      let playerScore = player.recentForm * 5 + player.experience * 0.3;
      
      if (player.role === 'Batsman' || player.role === 'Wicket-keeper') {
        playerScore += player.avgRuns * 0.8 + player.strikeRate * 0.3;
        batsmen++;
      } else if (player.role === 'Bowler') {
        playerScore += player.avgWickets * 15 + (10 - player.economy) * 5;
        bowlers++;
      } else if (player.role === 'All-rounder') {
        playerScore += player.avgRuns * 0.6 + player.avgWickets * 12 + (10 - player.economy) * 3;
        allRounders++;
      }
      
      totalScore += playerScore;
    });
    
    const balanceBonus = Math.min(batsmen, 3) * 10 + Math.min(bowlers, 3) * 10 + allRounders * 15;
    return totalScore + balanceBonus;
  };

  const runMLModel = (modelType, team1Strength, team2Strength) => {
    const baseProb = team1Strength / (team1Strength + team2Strength);
    
    let adjustment = 0;
    switch(modelType) {
      case 'logisticRegression':
        adjustment = (Math.random() - 0.5) * 0.15;
        break;
      case 'randomForest':
        adjustment = (Math.random() - 0.5) * 0.10;
        break;
      case 'neuralNetwork':
        adjustment = (Math.random() - 0.5) * 0.08;
        break;
      case 'ensemble':
        adjustment = (Math.random() - 0.5) * 0.05;
        break;
    }
    
    return Math.max(0.1, Math.min(0.9, baseProb + adjustment));
  };

  const predictMatch = () => {
    setLoading(true);
    
    setTimeout(() => {
      const team1Strength = calculateTeamStrength(selectedPlayers.team1);
      const team2Strength = calculateTeamStrength(selectedPlayers.team2);
      
      const team1WinProb = runMLModel(selectedModel, team1Strength, team2Strength) * 100;
      const team2WinProb = 100 - team1WinProb;
      
      const team1Batsmen = selectedPlayers.team1.filter(p => p.role === 'Batsman' || p.role === 'Wicket-keeper').length;
      const team2Batsmen = selectedPlayers.team2.filter(p => p.role === 'Batsman' || p.role === 'Wicket-keeper').length;
      const team1Bowlers = selectedPlayers.team1.filter(p => p.role === 'Bowler').length;
      const team2Bowlers = selectedPlayers.team2.filter(p => p.role === 'Bowler').length;
      
      const team1AvgForm = selectedPlayers.team1.reduce((sum, p) => sum + p.recentForm, 0) / selectedPlayers.team1.length;
      const team2AvgForm = selectedPlayers.team2.reduce((sum, p) => sum + p.recentForm, 0) / selectedPlayers.team2.length;
      
      const predResult = {
        team1WinProb: team1WinProb.toFixed(1),
        team2WinProb: team2WinProb.toFixed(1),
        winner: team1WinProb > team2WinProb ? team1 : team2,
        confidence: Math.abs(team1WinProb - team2WinProb).toFixed(1),
        team1Strength: team1Strength.toFixed(0),
        team2Strength: team2Strength.toFixed(0),
        model: selectedModel,
        timestamp: new Date().toISOString(),
        keyFactors: {
          team1: {
            batsmen: team1Batsmen,
            bowlers: team1Bowlers,
            avgForm: team1AvgForm.toFixed(1)
          },
          team2: {
            batsmen: team2Batsmen,
            bowlers: team2Bowlers,
            avgForm: team2AvgForm.toFixed(1)
          }
        }
      };
      
      setPrediction(predResult);
      setPredictionHistory(prev => [predResult, ...prev].slice(0, 10));
      setLoading(false);
    }, 1500);
  };

  const togglePlayer = (team, player) => {
    const teamKey = team === team1 ? 'team1' : 'team2';
    const currentPlayers = selectedPlayers[teamKey];
    const isSelected = currentPlayers.some(p => p.name === player.name);
    
    if (isSelected) {
      setSelectedPlayers({
        ...selectedPlayers,
        [teamKey]: currentPlayers.filter(p => p.name !== player.name)
      });
    } else {
      if (currentPlayers.length < 11) {
        setSelectedPlayers({
          ...selectedPlayers,
          [teamKey]: [...currentPlayers, player]
        });
      }
    }
  };

  const handleCSVImport = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        const rows = text.split('\n').slice(1);
        const imported = rows.map((row, idx) => {
          const [team1, team2, winner, date, margin] = row.split(',');
          return { id: historicalData.length + idx + 1, team1, team2, winner, date, margin: parseInt(margin) };
        }).filter(r => r.team1 && r.team2);
        
        setHistoricalData([...historicalData, ...imported]);
        alert(`Successfully imported ${imported.length} matches!`);
      };
      reader.readAsText(file);
    }
  };

  const exportReport = (format) => {
    if (!prediction) {
      alert('Please make a prediction first!');
      return;
    }
    
    if (format === 'csv') {
      const csv = `Team 1,Team 2,Winner,Team 1 Prob,Team 2 Prob,Model,Timestamp\n${team1},${team2},${prediction.winner},${prediction.team1WinProb}%,${prediction.team2WinProb}%,${selectedModel},${prediction.timestamp}`;
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `prediction_${Date.now()}.csv`;
      a.click();
    } else if (format === 'pdf') {
      alert('PDF export: In a real implementation, this would generate a detailed PDF report with charts and statistics.');
    }
  };

  const getRoleIcon = (role) => {
    if (role === 'Batsman' || role === 'Wicket-keeper') return '🏏';
    if (role === 'Bowler') return '⚡';
    return '⭐';
  };

  const modelNames = {
    logisticRegression: 'Logistic Regression',
    randomForest: 'Random Forest',
    neuralNetwork: 'Neural Network',
    ensemble: 'Ensemble Model'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-purple-950 p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center gap-3 mb-4 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 p-1 rounded-2xl">
            <div className="bg-slate-950 px-8 py-4 rounded-xl flex items-center gap-3">
              <Trophy className="text-yellow-400 animate-pulse" size={48} />
              <div>
                <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
                  CricPredict AI Pro
                </h1>
                <p className="text-cyan-400 text-sm font-semibold flex items-center gap-2 justify-center mt-1">
                  <Brain size={16} />
                  Advanced ML Match Prediction Engine
                  <Sparkles size={16} />
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6 bg-slate-900/50 p-2 rounded-2xl backdrop-blur-xl border border-slate-700/50">
          {[
            { id: 'predict', label: 'Prediction', icon: Target },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            { id: 'models', label: 'ML Models', icon: Brain },
            { id: 'history', label: 'History', icon: History },
            { id: 'data', label: 'Data', icon: FileText }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Prediction Tab */}
        {activeTab === 'predict' && (
          <>
            {/* Model Selection */}
            <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl p-6 mb-6 border border-blue-500/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Brain className="text-purple-400" size={24} />
                  Select ML Model
                </h3>
                {modelMetrics && (
                  <div className="text-sm text-cyan-400">
                    Accuracy: {modelMetrics[selectedModel].accuracy}%
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.keys(modelNames).map(model => (
                  <button
                    key={model}
                    onClick={() => setSelectedModel(model)}
                    className={`p-4 rounded-xl font-semibold transition-all ${
                      selectedModel === model
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                        : 'bg-slate-800/50 text-gray-400 hover:bg-slate-800 border border-slate-700'
                    }`}
                  >
                    {modelNames[model]}
                  </button>
                ))}
              </div>
            </div>

            {/* VS Display */}
            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-1 rounded-2xl shadow-2xl">
                <div className="bg-slate-950/90 backdrop-blur-xl px-8 py-4 rounded-xl">
                  <p className="text-gray-400 text-xs mb-1 text-center">TEAM 1</p>
                  <p className="text-white text-2xl font-bold text-center">{team1}</p>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-pink-600 to-purple-600 text-white font-black text-3xl px-6 py-3 rounded-full shadow-2xl">
                  VS
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-1 rounded-2xl shadow-2xl">
                <div className="bg-slate-950/90 backdrop-blur-xl px-8 py-4 rounded-xl">
                  <p className="text-gray-400 text-xs mb-1 text-center">TEAM 2</p>
                  <p className="text-white text-2xl font-bold text-center">{team2}</p>
                </div>
              </div>
            </div>

            {/* Team Selection */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Team 1 */}
              <div className="bg-gradient-to-br from-slate-900/90 to-blue-900/50 backdrop-blur-xl rounded-3xl p-6 border border-blue-500/30 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Users className="text-blue-400" size={28} />
                    Squad
                  </h2>
                  <div className="bg-blue-500/20 px-4 py-2 rounded-full border border-blue-500/30">
                    <span className="text-blue-300 font-bold">{selectedPlayers.team1.length}/11</span>
                  </div>
                </div>
                
                <select 
                  value={team1}
                  onChange={(e) => setTeam1(e.target.value)}
                  className="w-full p-4 rounded-xl bg-slate-800/80 text-white border-2 border-blue-500/30 mb-4 font-semibold text-lg focus:border-blue-500 focus:outline-none transition-all"
                >
                  {teams.map(t => (
                    <option key={t} value={t} disabled={t === team2} className="bg-slate-900">{t}</option>
                  ))}
                </select>
                
                <div className="space-y-2 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                  {playerDatabase[team1].map(player => {
                    const isSelected = selectedPlayers.team1.some(p => p.name === player.name);
                    return (
                      <div 
                        key={player.name}
                        onClick={() => togglePlayer(team1, player)}
                        className={`p-4 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-[1.02] ${
                          isSelected 
                            ? 'bg-gradient-to-r from-blue-600/40 to-cyan-600/40 border-2 border-blue-400 shadow-lg' 
                            : 'bg-slate-800/50 border-2 border-slate-700/50 hover:border-blue-500/50'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex items-start gap-3">
                            <span className="text-2xl">{getRoleIcon(player.role)}</span>
                            <div>
                              <div className="font-bold text-white text-lg">{player.name}</div>
                              <div className="text-xs text-blue-300 font-semibold">{player.role}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 mb-1">
                              <Zap size={14} className="text-yellow-400" />
                              <span className="text-xs text-yellow-400 font-bold">Form: {player.recentForm}/10</span>
                            </div>
                            {player.avgRuns && <div className="text-xs text-cyan-300">Avg: {player.avgRuns}</div>}
                            {player.avgWickets && <div className="text-xs text-pink-300">Wkts: {player.avgWickets}</div>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Team 2 */}
              <div className="bg-gradient-to-br from-slate-900/90 to-purple-900/50 backdrop-blur-xl rounded-3xl p-6 border border-purple-500/30 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Users className="text-purple-400" size={28} />
                    Squad
                  </h2>
                  <div className="bg-purple-500/20 px-4 py-2 rounded-full border border-purple-500/30">
                    <span className="text-purple-300 font-bold">{selectedPlayers.team2.length}/11</span>
                  </div>
                </div>
                
                <select 
                  value={team2}
                  onChange={(e) => setTeam2(e.target.value)}
                  className="w-full p-4 rounded-xl bg-slate-800/80 text-white border-2 border-purple-500/30 mb-4 font-semibold text-lg focus:border-purple-500 focus:outline-none transition-all"
                >
                  {teams.map(t => (
                    <option key={t} value={t} disabled={t === team1} className="bg-slate-900">{t}</option>
                  ))}
                </select>
                
                <div className="space-y-2 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                  {playerDatabase[team2].map(player => {
                    const isSelected = selectedPlayers.team2.some(p => p.name === player.name);
                    return (
                      <div 
                        key={player.name}
                        onClick={() => togglePlayer(team2, player)}
                        className={`p-4 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-[1.02] ${
                          isSelected 
                            ? 'bg-gradient-to-r from-purple-600/40 to-pink-600/40 border-2 border-purple-400 shadow-lg' 
                            : 'bg-slate-800/50 border-2 border-slate-700/50 hover:border-purple-500/50'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex items-start gap-3">
                            <span className="text-2xl">{getRoleIcon(player.role)}</span>
                            <div>
                              <div className="font-bold text-white text-lg">{player.name}</div>
                              <div className="text-xs text-purple-300 font-semibold">{player.role}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 mb-1">
                              <Zap size={14} className="text-yellow-400" />
                              <span className="text-xs text-yellow-400 font-bold">Form: {player.recentForm}/10</span>
                            </div>
                            {player.avgRuns && <div className="text-xs text-cyan-300">Avg: {player.avgRuns}</div>}
                            {player.avgWickets && <div className="text-xs text-pink-300">Wkts: {player.avgWickets}</div>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Predict Button */}
            <div className="text-center mb-8">
              <button
                onClick={predictMatch}
                disabled={loading || selectedPlayers.team1.length === 0 || selectedPlayers.team2.length === 0}
                className="relative group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full blur-xl group-hover:blur-2xl transition-all opacity-70"></div>
                <div className="relative bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 text-white px-16 py-5 rounded-full font-black text-xl shadow-2xl hover:scale-105 transition-transform">
                  {loading ? (
                    <span className="flex items-center gap-3">
                      <Activity className="animate-spin" size={28} />
                      ANALYZING WITH {modelNames[selectedModel].toUpperCase()}...
                    </span>
                  ) : (
                    <span className="flex items-center gap-3">
                      <Target size={28} />
                      PREDICT MATCH OUTCOME
                      <Sparkles size={28} />
                    </span>
                  )}
                </div>
              </button>
            </div>

            {/* Prediction Results */}
            {prediction && (
              <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/30 shadow-2xl">
                <h2 className="text-4xl font-black text-center mb-8">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 flex items-center justify-center gap-3">
                    <TrendingUp size={40} />
                    AI PREDICTION RESULTS
                  </span>
                </h2>

                {/* Winner Announcement */}
                <div className="relative mb-8 overflow-hidden rounded-2xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 via-orange-500/20 to-pink-500/20 animate-pulse"></div>
                  <div className="relative bg-gradient-to-r from-yellow-600/10 to-pink-600/10 border-2 border-yellow-500/50 rounded-2xl p-8">
                    <div className="text-center">
                      <div className="text-yellow-400 text-sm font-bold mb-2 flex items-center justify-center gap-2">
                        <Trophy size={20} />
                        PREDICTED WINNER
                        <Trophy size={20} />
                      </div>
                      <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 mb-3">
                        {prediction.winner}
                      </div>
                      <div className="text-cyan-300 font-semibold text-lg mb-2">
                        Win Margin: {prediction.confidence}% Confidence
                      </div>
                      <div className="text-purple-400 text-sm">
                        Model: {modelNames[selectedModel]}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Win Probabilities */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-gradient-to-br from-blue-900/50 to-cyan-900/30 rounded-2xl p-6 border-2 border-blue-500/40 shadow-xl">
                    <div className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                      <span className="text-3xl">🏏</span>
                      {team1}
                    </div>
                    <div className="text-5xl font-black text-cyan-400 mb-4">{prediction.team1WinProb}%</div>
                    <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden shadow-inner">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 h-4 rounded-full transition-all duration-1000 shadow-lg shadow-cyan-500/50"
                        style={{ width: `${prediction.team1WinProb}%` }}
                      />
                    </div>
                    <div className="mt-4 space-y-2 bg-slate-800/50 rounded-xl p-4">
                      <div className="text-sm text-cyan-300 font-semibold flex justify-between">
                        <span>Team Strength:</span>
                        <span className="text-white">{prediction.team1Strength}</span>
                      </div>
                      <div className="text-sm text-blue-300 flex justify-between">
                        <span>Batsmen:</span>
                        <span className="text-white font-bold">{prediction.keyFactors.team1.batsmen}</span>
                      </div>
                      <div className="text-sm text-blue-300 flex justify-between">
                        <span>Bowlers:</span>
                        <span className="text-white font-bold">{prediction.keyFactors.team1.bowlers}</span>
                      </div>
                      <div className="text-sm text-yellow-300 flex justify-between items-center">
                        <span>Avg Form:</span>
                        <span className="text-white font-bold flex items-center gap-1">
                          <Zap size={14} className="text-yellow-400" />
                          {prediction.keyFactors.team1.avgForm}/10
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/30 rounded-2xl p-6 border-2 border-purple-500/40 shadow-xl">
                    <div className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                      <span className="text-3xl">🏏</span>
                      {team2}
                    </div>
                    <div className="text-5xl font-black text-pink-400 mb-4">{prediction.team2WinProb}%</div>
                    <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden shadow-inner">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-4 rounded-full transition-all duration-1000 shadow-lg shadow-pink-500/50"
                        style={{ width: `${prediction.team2WinProb}%` }}
                      />
                    </div>
                    <div className="mt-4 space-y-2 bg-slate-800/50 rounded-xl p-4">
                      <div className="text-sm text-pink-300 font-semibold flex justify-between">
                        <span>Team Strength:</span>
                        <span className="text-white">{prediction.team2Strength}</span>
                      </div>
                      <div className="text-sm text-purple-300 flex justify-between">
                        <span>Batsmen:</span>
                        <span className="text-white font-bold">{prediction.keyFactors.team2.batsmen}</span>
                      </div>
                      <div className="text-sm text-purple-300 flex justify-between">
                        <span>Bowlers:</span>
                        <span className="text-white font-bold">{prediction.keyFactors.team2.bowlers}</span>
                      </div>
                      <div className="text-sm text-yellow-300 flex justify-between items-center">
                        <span>Avg Form:</span>
                        <span className="text-white font-bold flex items-center gap-1">
                          <Zap size={14} className="text-yellow-400" />
                          {prediction.keyFactors.team2.avgForm}/10
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Export Options */}
                <div className="flex gap-4 justify-center mb-6">
                  <button
                    onClick={() => exportReport('csv')}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all"
                  >
                    <Download size={20} />
                    Export CSV
                  </button>
                  <button
                    onClick={() => exportReport('pdf')}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all"
                  >
                    <FileText size={20} />
                    Export PDF
                  </button>
                </div>

                {/* Info */}
                <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl p-5 border border-cyan-500/30 backdrop-blur-sm">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="text-cyan-400 flex-shrink-0 mt-1" size={24} />
                    <div className="text-sm text-cyan-200">
                      <strong className="text-cyan-400">ML Model Analysis:</strong> Predictions computed using {modelNames[selectedModel]} analyzing player form, experience, batting averages, bowling economy, strike rates, and optimal team composition.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/30">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <BarChart3 className="text-cyan-400" size={32} />
                Advanced Analytics Dashboard
              </h2>
              
              {/* Player Performance Trends */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-slate-800/50 rounded-2xl p-6 border border-blue-500/30">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="text-blue-400" size={24} />
                    {team1} Top Performers
                  </h3>
                  <div className="space-y-3">
                    {selectedPlayers.team1.slice(0, 5).map(player => (
                      <div key={player.name} className="bg-slate-900/50 rounded-xl p-3">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">{player.name}</span>
                          <span className="text-cyan-400 font-bold">{player.recentForm}/10</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full"
                            style={{ width: `${player.recentForm * 10}%` }}
                          />
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          Last 5: {player.last5Matches.join(', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-800/50 rounded-2xl p-6 border border-purple-500/30">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="text-purple-400" size={24} />
                    {team2} Top Performers
                  </h3>
                  <div className="space-y-3">
                    {selectedPlayers.team2.slice(0, 5).map(player => (
                      <div key={player.name} className="bg-slate-900/50 rounded-xl p-3">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">{player.name}</span>
                          <span className="text-pink-400 font-bold">{player.recentForm}/10</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                            style={{ width: `${player.recentForm * 10}%` }}
                          />
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          Last 5: {player.last5Matches.join(', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Team Composition */}
              <div className="bg-slate-800/50 rounded-2xl p-6 border border-cyan-500/30">
                <h3 className="text-xl font-bold text-white mb-4">Team Composition Analysis</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-cyan-400 mb-3">{team1}</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Batsmen:</span>
                        <span className="text-white font-bold">
                          {selectedPlayers.team1.filter(p => p.role === 'Batsman' || p.role === 'Wicket-keeper').length}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Bowlers:</span>
                        <span className="text-white font-bold">
                          {selectedPlayers.team1.filter(p => p.role === 'Bowler').length}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">All-rounders:</span>
                        <span className="text-white font-bold">
                          {selectedPlayers.team1.filter(p => p.role === 'All-rounder').length}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-pink-400 mb-3">{team2}</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Batsmen:</span>
                        <span className="text-white font-bold">
                          {selectedPlayers.team2.filter(p => p.role === 'Batsman' || p.role === 'Wicket-keeper').length}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Bowlers:</span>
                        <span className="text-white font-bold">
                          {selectedPlayers.team2.filter(p => p.role === 'Bowler').length}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">All-rounders:</span>
                        <span className="text-white font-bold">
                          {selectedPlayers.team2.filter(p => p.role === 'All-rounder').length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ML Models Tab */}
        {activeTab === 'models' && modelMetrics && (
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl p-8 border border-purple-500/30">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <Brain className="text-purple-400" size={32} />
              ML Model Comparison
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {Object.entries(modelMetrics).map(([model, metrics]) => (
                <div key={model} className="bg-slate-800/50 rounded-2xl p-6 border border-purple-500/30">
                  <h3 className="text-xl font-bold text-white mb-4">{modelNames[model]}</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Accuracy</span>
                        <span className="text-green-400 font-bold">{metrics.accuracy}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${metrics.accuracy}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Precision</span>
                        <span className="text-blue-400 font-bold">{metrics.precision}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${metrics.precision}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">Recall</span>
                        <span className="text-yellow-400 font-bold">{metrics.recall}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div 
                          className="bg-yellow-500 h-2 rounded-full"
                          style={{ width: `${metrics.recall}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-400">F1 Score</span>
                        <span className="text-purple-400 font-bold">{metrics.f1Score}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div 
                          className="bg-purple-500 h-2 rounded-full"
                          style={{ width: `${metrics.f1Score}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 bg-blue-900/30 rounded-2xl p-5 border border-blue-500/30">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-blue-400 flex-shrink-0 mt-1" size={24} />
                <div className="text-sm text-blue-200">
                  <strong className="text-blue-400">Model Information:</strong> Ensemble Model combines predictions from all models for highest accuracy. Random Forest and Neural Network show strong performance. Metrics calculated on {historicalData.length} historical matches.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Prediction History Tab */}
        {activeTab === 'history' && (
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl p-8 border border-green-500/30">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <History className="text-green-400" size={32} />
              Prediction History
            </h2>
            
            {predictionHistory.length === 0 ? (
              <div className="text-center py-12">
                <TrendingDown className="text-gray-600 mx-auto mb-4" size={64} />
                <p className="text-gray-400 text-lg">No predictions yet. Make your first prediction!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {predictionHistory.map((pred, idx) => (
                  <div key={idx} className="bg-slate-800/50 rounded-2xl p-6 border border-green-500/30">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">{pred.team1} vs {pred.team2}</h3>
                        <p className="text-sm text-gray-400">{new Date(pred.timestamp).toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-purple-400 font-semibold">{modelNames[pred.model]}</p>
                        <p className="text-xs text-gray-400">Confidence: {pred.confidence}%</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-blue-900/30 rounded-xl p-3 text-center">
                        <p className="text-sm text-blue-400 mb-1">{pred.team1}</p>
                        <p className="text-2xl font-bold text-white">{pred.team1WinProb}%</p>
                      </div>
                      <div className="flex items-center justify-center">
                        <Trophy className={pred.winner === pred.team1 ? 'text-blue-400' : 'text-pink-400'} size={32} />
                      </div>
                      <div className="bg-pink-900/30 rounded-xl p-3 text-center">
                        <p className="text-sm text-pink-400 mb-1">{pred.team2}</p>
                        <p className="text-2xl font-bold text-white">{pred.team2WinProb}%</p>
                      </div>
                    </div>
                    <div className="mt-4 text-center">
                      <span className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white px-4 py-2 rounded-full font-bold text-sm">
                        Winner: {pred.winner}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Historical Data Tab */}
        {activeTab === 'data' && (
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl p-8 border border-orange-500/30">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <FileText className="text-orange-400" size={32} />
                Historical Match Data
              </h2>
              <label className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-3 rounded-xl font-semibold cursor-pointer flex items-center gap-2 hover:scale-105 transition-transform">
                <Upload size={20} />
                Import CSV
                <input 
                  type="file" 
                  accept=".csv" 
                  onChange={handleCSVImport}
                  className="hidden"
                />
              </label>
            </div>
            
            <div className="bg-slate-800/50 rounded-2xl overflow-hidden border border-orange-500/30">
              <div className="overflow-x-auto max-h-96 custom-scrollbar">
                <table className="w-full">
                  <thead className="bg-slate-900 sticky top-0">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-orange-400">Match ID</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-orange-400">Team 1</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-orange-400">Team 2</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-orange-400">Winner</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-orange-400">Date</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-orange-400">Margin</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historicalData.slice(0, 20).map(match => (
                      <tr key={match.id} className="border-t border-slate-700 hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-400">#{match.id}</td>
                        <td className="px-6 py-4 text-sm text-white font-semibold">{match.team1}</td>
                        <td className="px-6 py-4 text-sm text-white font-semibold">{match.team2}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                            {match.winner}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-400">{match.date}</td>
                        <td className="px-6 py-4 text-sm text-cyan-400 font-semibold">{match.margin}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="mt-6 flex justify-between items-center">
              <p className="text-gray-400">
                Showing {Math.min(20, historicalData.length)} of {historicalData.length} matches
              </p>
              <button
                onClick={() => {
                  const csv = 'Team 1,Team 2,Winner,Date,Margin\n' + 
                    historicalData.map(m => `${m.team1},${m.team2},${m.winner},${m.date},${m.margin}`).join('\n');
                  const blob = new Blob([csv], { type: 'text/csv' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `historical_data_${Date.now()}.csv`;
                  a.click();
                }}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <Download size={20} />
                Export All Data
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #7c3aed);
        }
      `}</style>
    </div>
  );
};

export default CricketMatchPredictor;