export const generateHeadlines = (occasion: string, recipientType: string): string[] => {
  const occasionMap: Record<string, Record<string, string[]>> = {
    'Birthday': {
      'Parents': ['Happy Birthday, Mom & Dad!', 'Celebrating You Today!', 'Another Year of Love'],
      'Siblings': ['Happy Birthday, Sis/Bro!', 'Best Birthday Wishes!', 'Cheers to You!'],
      'Friends': ['Happy Birthday, Friend!', 'Make a Wish!', 'Party Time!'],
      'Colleague': ['Happy Birthday!', 'Wishing You the Best!', 'Celebrate Today!'],
      'Boss': ['Happy Birthday!', 'Best Wishes!', 'Have a Great Day!'],
      'Customer': ['Happy Birthday!', 'Celebrating You!', 'Best Wishes!'],
      'Lover': ['Happy Birthday, Love!', 'My Heart is Yours', 'Forever Yours'],
      'Teacher': ['Happy Birthday, Teacher!', 'Thank You & Celebrate!', 'Best Wishes!'],
      'Others': ['Happy Birthday!', 'Celebrate Today!', 'Make it Special!']
    },
    'Anniversary': {
      'Parents': ['Happy Anniversary!', 'Years of Love', 'Together Forever'],
      'Siblings': ['Happy Anniversary!', 'Congrats You Two!', 'Love Always'],
      'Friends': ['Happy Anniversary!', 'Cheers to Love!', 'Celebrating You Both'],
      'Colleague': ['Happy Anniversary!', 'Congratulations!', 'Best Wishes!'],
      'Boss': ['Happy Anniversary!', 'Congratulations!', 'Wishing You Well'],
      'Customer': ['Happy Anniversary!', 'Thank You!', 'Celebrating Together'],
      'Lover': ['Happy Anniversary, Love!', 'Forever & Always', 'My One & Only'],
      'Teacher': ['Happy Anniversary!', 'Congratulations!', 'Best Wishes!'],
      'Others': ['Happy Anniversary!', 'Celebrating Love!', 'Cheers to You!']
    },
    'Congratulations': {
      'default': ['Congratulations!', 'You Did It!', 'So Proud of You!']
    },
    'Thank You': {
      'default': ['Thank You!', 'Grateful for You', 'Thanks a Million!']
    },
    'Get Well': {
      'default': ['Get Well Soon!', 'Sending Healing Vibes', 'Feel Better Soon!']
    },
    'Farewell': {
      'default': ['Farewell, Friend!', 'Best Wishes Ahead', 'Good Luck!']
    },
    'New Baby': {
      'default': ['Welcome, Little One!', 'Congratulations!', 'Bundle of Joy!']
    },
    'Festive': {
      'default': ['Happy Holidays!', 'Season\'s Greetings!', 'Festive Wishes!']
    }
  }

  const occasionHeadlines = occasionMap[occasion]
  if (occasionHeadlines) {
    if (typeof occasionHeadlines === 'object' && !Array.isArray(occasionHeadlines)) {
      return occasionHeadlines[recipientType] || occasionHeadlines['default'] || ['Celebrate!', 'Best Wishes!', 'Thinking of You!']
    }
    return occasionHeadlines as string[]
  }

  return ['Celebrate!', 'Best Wishes!', 'Thinking of You!']
}
