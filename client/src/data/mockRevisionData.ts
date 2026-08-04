// src/data/mockRevisionData.ts

export const mockRevisionSessions = [
    {
      id: "session_001",
      title: "JavaScript Basics",
      sourceType: "file",
      sourceName: "js-notes.pdf",
      createdAt: "2026-06-05",
      totalQuestions: 4,
      completedQuestions: 1,
      messageCount: 4,
    },
    {
      id: "session_002",
      title: "React Hooks Deep Dive",
      sourceType: "link",
      sourceName: "Notion Notes",
      createdAt: "2026-06-04",
      totalQuestions: 3,
      completedQuestions: 3,
      messageCount: 9,
    },
  ];
  
  export const mockQuestions = [
    {
      id: "question_001",
      sessionId: "session_001",
      questionText: "Can you explain what a closure is in JavaScript?",
      expectedAnswer:
        "A closure is a function that remembers variables from its outer lexical scope even after the outer function has finished execution.",
      order: 1,
    },
    {
      id: "question_002",
      sessionId: "session_001",
      questionText: "What is the difference between let, const, and var?",
      expectedAnswer:
        "var is function-scoped, while let and const are block-scoped. const cannot be reassigned, while let can be reassigned.",
      order: 2,
    },
    {
      id: "question_003",
      sessionId: "session_001",
      questionText: "What is event bubbling in JavaScript?",
      expectedAnswer:
        "Event bubbling is when an event starts from the target element and then propagates upward through its parent elements in the DOM.",
      order: 3,
    },
    {
      id: "question_004",
      sessionId: "session_001",
      questionText: "What is the difference between synchronous and asynchronous JavaScript?",
      expectedAnswer:
        "Synchronous JavaScript runs line by line, blocking the next task until the current one finishes. Asynchronous JavaScript allows tasks like API calls or timers to run without blocking the main thread.",
      order: 4,
    },
  ];
  
  export const mockMessages = [
    {
      id: "message_001",
      sessionId: "session_001",
      questionId: "question_001",
      role: "ai",
      content: "Can you explain what a closure is in JavaScript?",
      createdAt: "2026-06-05T08:00:00Z",
    },
    {
      id: "message_002",
      sessionId: "session_001",
      questionId: "question_001",
      role: "user",
      content:
        "A closure is when a function remembers variables from its outer scope.",
      createdAt: "2026-06-05T08:01:00Z",
    },
    {
      id: "message_003",
      sessionId: "session_001",
      questionId: "question_001",
      role: "ai",
      content:
        "Good answer. You understood the core idea. To improve it, mention that the function remembers those variables even after the outer function has finished running.",
      createdAt: "2026-06-05T08:01:30Z",
    },
    {
      id: "message_004",
      sessionId: "session_001",
      questionId: "question_002",
      role: "ai",
      content: "What is the difference between let, const, and var?",
      createdAt: "2026-06-05T08:02:00Z",
    },
  ];
  
  export const mockFeedback = [
    {
      id: "feedback_001",
      sessionId: "session_001",
      questionId: "question_001",
      userAnswer:
        "A closure is when a function remembers variables from its outer scope.",
      score: 8,
      correct:
        "You correctly explained that a closure remembers variables from its outer scope.",
      improvement:
        "Also mention that this memory continues even after the outer function has returned.",
    },
    {
      id: "feedback_002",
      sessionId: "session_001",
      questionId: "question_002",
      userAnswer:
        "let and const are block scoped, var is function scoped. const cannot be changed.",
      score: 9,
      correct:
        "You correctly covered scope differences and const reassignment.",
      improvement:
        "You can also mention hoisting and temporal dead zone for let and const.",
    },
    {
      id: "feedback_003",
      sessionId: "session_001",
      questionId: "question_003",
      userAnswer:
        "Event bubbling means the event moves from child element to parent elements.",
      score: 8,
      correct:
        "You understood that events move upward from the target element to its ancestors.",
      improvement:
        "Also mention that event.stopPropagation() can be used to stop bubbling.",
    },
    {
      id: "feedback_004",
      sessionId: "session_001",
      questionId: "question_004",
      userAnswer:
        "Synchronous code runs one by one, async code can run later without blocking.",
      score: 8,
      correct:
        "You correctly explained the blocking vs non-blocking behavior.",
      improvement:
        "You can add examples like setTimeout, promises, async/await, or API calls.",
    },
  ];