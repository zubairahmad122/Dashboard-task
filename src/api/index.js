import projectsData from '../data/projects.json';
import leaderboardData from '../data/leaderboard.json';
import userData from '../data/user.json';
import { NETWORK_CONFIG } from '../constants';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const randomDelay = () =>
  Math.floor(Math.random() * (NETWORK_CONFIG.maxDelay - NETWORK_CONFIG.minDelay)) +
  NETWORK_CONFIG.minDelay;

const simulateNetwork = async (data) => {
  await delay(randomDelay());

  if (Math.random() < NETWORK_CONFIG.errorRate) {
    throw new Error(NETWORK_CONFIG.errorMessage);
  }

  return structuredClone(data);
};

export const fetchProjects = () => simulateNetwork(projectsData);

export const fetchLeaderboard = () => simulateNetwork(leaderboardData);

export const fetchUser = () => simulateNetwork(userData);
