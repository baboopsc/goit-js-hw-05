const sortByDescendingFriendCount = (users) => {
  return users.toSorted((a, b) => b.friends.length - a.friends.length);
};

// Test kodlarını buraya yapıştırabilirsin.