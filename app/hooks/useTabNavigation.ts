import { useState } from 'react';

export function useTabNavigation<T extends string>(initialTab: T) {
  const [activeTab, setActiveTab] = useState<T>(initialTab);

  const changeTab = (tab: T) => {
    setActiveTab(tab);
  };

  return {
    activeTab,
    changeTab,
    setActiveTab
  };
}