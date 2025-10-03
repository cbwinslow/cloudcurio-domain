// Theme hook for AI-specific components
import { useTheme } from '@/lib/theme/provider';

// Hook to get theme-aware styles for AI components
export const useAIComponentTheme = () => {
  const { theme } = useTheme();
  
  return {
    // Research component theme
    research: {
      card: theme === 'dark' 
        ? 'bg-card border border-border' 
        : 'bg-card border border-border',
      header: 'bg-muted/50',
      content: 'bg-background',
      citation: theme === 'dark' 
        ? 'bg-primary/10 hover:bg-primary/20' 
        : 'bg-primary/10 hover:bg-primary/20',
    },
    // Blog editor theme
    blogEditor: {
      toolbar: theme === 'dark' 
        ? 'bg-muted border-border' 
        : 'bg-muted border-border',
      editor: theme === 'dark' 
        ? 'bg-card border-border' 
        : 'bg-card border-border',
    },
    // Knowledge base theme
    knowledgeBase: {
      card: theme === 'dark' 
        ? 'bg-card hover:bg-accent/50 border-border' 
        : 'bg-card hover:bg-accent/50 border-border',
      tag: theme === 'dark' 
        ? 'bg-secondary text-secondary-foreground' 
        : 'bg-secondary text-secondary-foreground',
    },
    // Chat interface theme
    chat: {
      userMessage: theme === 'dark' 
        ? 'bg-primary text-primary-foreground rounded-tr-none' 
        : 'bg-primary text-primary-foreground rounded-tr-none',
      botMessage: theme === 'dark' 
        ? 'bg-muted rounded-tl-none' 
        : 'bg-muted rounded-tl-none',
      input: theme === 'dark' 
        ? 'bg-card border-border' 
        : 'bg-card border-border',
    },
  };
};