import * as React from 'react';
import { cn } from '@/lib/utils';

const Tabs = ({
  value,
  onValueChange,
  children,
  className,
}: {
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}) => {
  const [activeTab, setActiveTab] = React.useState(value || '');

  React.useEffect(() => {
    if (value !== undefined) {
      setActiveTab(value);
    }
  }, [value]);

  const handleTabChange = (tabValue: string) => {
    setActiveTab(tabValue);
    if (onValueChange) {
      onValueChange(tabValue);
    }
  };

  const contextValue = React.useMemo(() => ({
    activeTab,
    handleTabChange
  }), [activeTab, handleTabChange]);

  return (
    <TabsContext.Provider value={contextValue}>
      <div className={cn('relative', className)}>
        {React.Children.map(children, child => 
          typeof child === 'object' && (child as React.ReactElement).type === TabsList
            ? React.cloneElement(child as React.ReactElement, { activeTab })
            : child
        )}
      </div>
    </TabsContext.Provider>
  );
};

const TabsContext = React.createContext<{
  activeTab: string;
  handleTabChange: (value: string) => void;
}>({
  activeTab: '',
  handleTabChange: () => {},
});

const TabsList = ({
  children,
  activeTab,
  className,
}: {
  children: React.ReactNode;
  activeTab?: string;
  className?: string;
}) => {
  return (
    <div className={cn(
      'inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground',
      className
    )}>
      {React.Children.map(children, child =>
        typeof child === 'object'
          ? React.cloneElement(child as React.ReactElement, { activeTab })
          : child
      )}
    </div>
  );
};

const TabsTrigger = ({
  value,
  children,
  activeTab,
  className,
  onClick,
}: {
  value: string;
  children: React.ReactNode;
  activeTab?: string;
  className?: string;
  onClick?: () => void;
}) => {
  const context = React.useContext(TabsContext);

  const handleClick = () => {
    context.handleTabChange(value);
    if (onClick) onClick();
  };

  const isActive = activeTab === value;

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm',
        isActive
          ? 'bg-background text-foreground shadow-sm'
          : 'text-muted-foreground hover:text-foreground',
        className
      )}
      onClick={handleClick}
      data-state={isActive ? 'active' : 'inactive'}
    >
      {children}
    </button>
  );
};

const TabsContent = ({
  value,
  children,
  className,
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) => {
  const context = React.useContext(TabsContext);

  if (context.activeTab !== value) {
    return null;
  }

  return (
    <div
      className={cn(
        'mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        className
      )}
    >
      {children}
    </div>
  );
};

Tabs.List = TabsList;
Tabs.Trigger = TabsTrigger;
Tabs.Content = TabsContent;

export { Tabs };