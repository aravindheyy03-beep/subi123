// Memory service for handling memory storage and retrieval
export interface Memory {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
  context: {
    brightness: number;
    websites: string[];
    wallpaper?: string;
  };
  userId: string;
}

class MemoryService {
  private STORAGE_KEY = 'memories';

  // Get all memories for the current user
  getMemories(): Memory[] {
    try {
      const memoriesStr = localStorage.getItem(this.STORAGE_KEY);
      const memories = memoriesStr ? JSON.parse(memoriesStr) : [];
      
      // Convert timestamp strings back to Date objects
      return memories.map((memory: any) => ({
        ...memory,
        timestamp: new Date(memory.timestamp)
      }));
    } catch (error) {
      console.error('Error loading memories:', error);
      return [];
    }
  }

  // Save a new memory
  saveMemory(memory: Omit<Memory, 'id' | 'timestamp' | 'userId'>, userId: string): Memory {
    const memories = this.getMemories();
    
    const newMemory: Memory = {
      id: this.generateId(),
      timestamp: new Date(),
      userId,
      ...memory
    };
    
    memories.push(newMemory);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(memories));
    
    return newMemory;
  }

  // Update an existing memory
  updateMemory(id: string, updates: Partial<Memory>): Memory | null {
    const memories = this.getMemories();
    const index = memories.findIndex(memory => memory.id === id);
    
    if (index === -1) return null;
    
    memories[index] = { ...memories[index], ...updates };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(memories));
    
    return memories[index];
  }

  // Delete a memory
  deleteMemory(id: string): boolean {
    const memories = this.getMemories();
    const initialLength = memories.length;
    
    const filteredMemories = memories.filter(memory => memory.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filteredMemories));
    
    return filteredMemories.length < initialLength;
  }

  // Get a specific memory by ID
  getMemoryById(id: string): Memory | null {
    const memories = this.getMemories();
    const memory = memories.find(m => m.id === id);
    return memory || null;
  }

  // Get memories for a specific user
  getUserMemories(userId: string): Memory[] {
    const memories = this.getMemories();
    return memories.filter(memory => memory.userId === userId);
  }

  // Generate a unique ID
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

export default new MemoryService();