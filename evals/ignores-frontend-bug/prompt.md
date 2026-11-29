---
description: A front-end bug with nothing to do with design (a React effect that loops) does not load the skill.
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

My React component re-renders forever. Why, and how do I fix it?

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(count + 1);
  }, [count]);
  return <p>{count}</p>;
}
```
