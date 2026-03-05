// Bookmarks utility — localStorage-backed bookmarked topics
const BOOKMARKS_KEY = 'vidyasetu_bookmarks';
const DOUBTS_KEY = 'vidyasetu_doubts_count';

export function getBookmarks() {
    return JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]');
}

export function isBookmarked(courseCode, unitNum, topic) {
    return getBookmarks().some(b => b.courseCode === courseCode && b.unitNum === unitNum && b.topic === topic);
}

export function toggleBookmark(courseCode, courseTitle, unitNum, unitTitle, topic) {
    const bookmarks = getBookmarks();
    const idx = bookmarks.findIndex(b => b.courseCode === courseCode && b.unitNum === unitNum && b.topic === topic);
    if (idx !== -1) {
        bookmarks.splice(idx, 1);
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
        return false; // removed
    } else {
        bookmarks.unshift({ courseCode, courseTitle, unitNum, unitTitle, topic, savedAt: new Date().toISOString() });
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks.slice(0, 100)));
        return true; // added
    }
}

export function clearBookmarks() {
    localStorage.removeItem(BOOKMARKS_KEY);
}

export function incrementDoubtCount() {
    const count = parseInt(localStorage.getItem(DOUBTS_KEY) || '0') + 1;
    localStorage.setItem(DOUBTS_KEY, String(count));
    return count;
}

export function getDoubtCount() {
    return parseInt(localStorage.getItem(DOUBTS_KEY) || '0');
}

export function getStats() {
    const notes = JSON.parse(localStorage.getItem('vidyasetu_saved_notes') || '[]');
    const bookmarks = getBookmarks();
    const doubts = getDoubtCount();
    return {
        notesCrafted: notes.length,
        doubtsSolved: doubts,
        keyBookmarks: bookmarks.length
    };
}
