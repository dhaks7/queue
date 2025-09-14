export const getCurrentTime = (): string => {
  const now = new Date();
  return now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Check menu item availability
 * Returns: "Available", "Pre-Order Available", or "Not Available"
 */
export const checkMenuItemStatus = (
  availableFrom: string,
  availableTo: string
): string => {
  const now = new Date();
  const currentTime = now.getHours() * 100 + now.getMinutes();

  const fromTime = parseInt(availableFrom.replace(':', ''));
  const toTime = parseInt(availableTo.replace(':', ''));

  if (currentTime >= fromTime && currentTime <= toTime) {
    return "Available ✅";
  } else if (currentTime < fromTime) {
    return "Pre-Order Available ⏳";
  } else {
    return "Not Available ❌";
  }
};

export const calculateEstimatedWaitTime = (
  queuePosition: number,
  averageServiceTime: number = 2
): number => {
  // Calculate wait time based on position and average service time per order
  return Math.max(5, queuePosition * averageServiceTime); // Minimum 5 minutes
};

export const getTimeUntilAvailable = (availableFrom: string): number => {
  const now = new Date();
  const currentTime = now.getHours() * 100 + now.getMinutes();
  const fromTime = parseInt(availableFrom.replace(':', ''));

  if (currentTime < fromTime) {
    const hours = Math.floor((fromTime - currentTime) / 100);
    const minutes = (fromTime - currentTime) % 100;
    return hours * 60 + minutes; // Return minutes until available
  }

  return 0; // Already available
};

export const formatWaitTime = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} minutes`;
  } else {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    if (remainingMinutes === 0) {
      return `${hours} hour${hours > 1 ? 's' : ''}`;
    } else {
      return `${hours}h ${remainingMinutes}m`;
    }
  }
};

export const getBusinessHours = () => {
  return {
    breakfast: { start: '08:00', end: '11:00', label: 'Breakfast' },
    lunch: { start: '12:00', end: '15:00', label: 'Lunch' },
    snacks: { start: '15:00', end: '18:00', label: 'Snacks' },
    dinner: { start: '19:00', end: '22:00', label: 'Dinner' }, // Extended till 10 PM
  };
};

export const getCurrentMealPeriod = (): string => {
  const now = new Date();
  const currentTime = now.getHours() * 100 + now.getMinutes();
  const businessHours = getBusinessHours();

  for (const [period, hours] of Object.entries(businessHours)) {
    const startTime = parseInt(hours.start.replace(':', ''));
    const endTime = parseInt(hours.end.replace(':', ''));

    if (currentTime >= startTime && currentTime <= endTime) {
      return hours.label;
    }
  }

  return 'Closed';
};
