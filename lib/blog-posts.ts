export type BlogCategory = "javascript" | "experience"

export interface BlogPost {
  id: string
  slug: string
  title_en: string
  title_vi: string
  description_en: string
  description_vi: string
  content_en: string
  content_vi: string
  category: BlogCategory
  tags: string[]
  date: string
  readTime: number
  featured?: boolean
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "async-await-vs-promises",
    title_en: "Understanding Async/Await vs Promises in JavaScript",
    title_vi: "Hiểu Rõ Async/Await vs Promises trong JavaScript",
    description_en:
      "A comprehensive guide to understanding the difference between async/await and promises, and when to use each one.",
    description_vi:
      "Hướng dẫn chi tiết về sự khác biệt giữa async/await và promises, và khi nào nên sử dụng mỗi cái.",
    content_en: `
# Understanding Async/Await vs Promises

JavaScript's asynchronous programming has evolved significantly over the years. Understanding the difference between Promises and async/await is crucial for writing modern, readable code.

## What are Promises?

A Promise is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value.

\`\`\`javascript
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('Success!');
  }, 1000);
});

myPromise
  .then(result => console.log(result))
  .catch(error => console.error(error));
\`\`\`

## What is Async/Await?

Async/await is syntactic sugar built on top of promises, making asynchronous code look and behave more like synchronous code.

\`\`\`javascript
async function getData() {
  try {
    const result = await myPromise;
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}
\`\`\`

## Key Differences

1. **Readability**: Async/await is more readable and easier to follow
2. **Error Handling**: Both use try/catch, but async/await is more intuitive
3. **Debugging**: Async/await functions appear in stack traces

## When to Use Each

- Use **Promises** when working with existing APIs or library code
- Use **async/await** for new code and when you want better readability
    `,
    content_vi: `
# Hiểu Rõ Async/Await vs Promises trong JavaScript

Lập trình bất đồng bộ trong JavaScript đã phát triển rất nhiều. Hiểu rõ sự khác biệt giữa Promises và async/await là rất quan trọng.

## Promises là gì?

Promise là một object đại diện cho kết quả cuối cùng (hoặc thất bại) của một hoạt động bất đồng bộ.

\`\`\`javascript
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('Thành công!');
  }, 1000);
});

myPromise
  .then(result => console.log(result))
  .catch(error => console.error(error));
\`\`\`

## Async/Await là gì?

Async/await là syntactic sugar được xây dựng trên promises, làm cho code bất đồng bộ trông và hoạt động giống như code đồng bộ.

\`\`\`javascript
async function getData() {
  try {
    const result = await myPromise;
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}
\`\`\`

## Sự Khác Biệt Chính

1. **Khả năng đọc**: Async/await dễ đọc hơn và dễ theo dõi hơn
2. **Xử lý lỗi**: Cả hai đều sử dụng try/catch, nhưng async/await trực quan hơn
3. **Debugging**: Hàm async/await hiển thị trong stack traces

## Khi nào sử dụng mỗi cái?

- Sử dụng **Promises** khi làm việc với API hoặc mã thư viện hiện có
- Sử dụng **async/await** cho code mới và khi bạn muốn khả năng đọc tốt hơn
    `,
    category: "javascript",
    tags: ["async", "promises", "javascript"],
    date: "2024-01-15",
    readTime: 8,
    featured: true,
  },
  {
    id: "2",
    slug: "react-hooks-best-practices",
    title_en: "React Hooks Best Practices for Clean Code",
    title_vi: "Các Thực Hành Tốt Nhất của React Hooks cho Code Sạch",
    description_en:
      "Learn the best practices for using React Hooks to write cleaner, more maintainable React components.",
    description_vi:
      "Tìm hiểu các thực hành tốt nhất để sử dụng React Hooks và viết các component React sạch hơn, dễ bảo trì hơn.",
    content_en: `
# React Hooks Best Practices

React Hooks revolutionized how we write React components. Here are the best practices to follow.

## Rules of Hooks

1. Only call Hooks at the top level
2. Only call Hooks from React function components

## Custom Hooks

Creating custom hooks helps you extract component logic into reusable functions.

\`\`\`javascript
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}
\`\`\`

## Performance Optimization

Use \`useMemo\` and \`useCallback\` wisely to avoid unnecessary re-renders.

## Dependency Arrays

Always include all dependencies in your effect dependency arrays to avoid bugs.
    `,
    content_vi: `
# Các Thực Hành Tốt Nhất của React Hooks

React Hooks đã cách mạng hóa cách chúng ta viết các component React. Đây là các thực hành tốt nhất cần tuân theo.

## Quy Tắc của Hooks

1. Chỉ gọi Hooks ở cấp cao nhất
2. Chỉ gọi Hooks từ các component hàm React

## Custom Hooks

Tạo custom hooks giúp bạn trích xuất logic component thành các hàm có thể tái sử dụng.

\`\`\`javascript
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}
\`\`\`

## Tối Ưu Hóa Hiệu Suất

Sử dụng \`useMemo\` và \`useCallback\` một cách khôn ngoan để tránh việc re-render không cần thiết.

## Mảng Phụ Thuộc

Luôn bao gồm tất cả các phụ thuộc trong mảng phụ thuộc effect của bạn để tránh lỗi.
    `,
    category: "javascript",
    tags: ["react", "hooks", "javascript"],
    date: "2024-01-20",
    readTime: 10,
  },
  {
    id: "3",
    slug: "my-journey-as-developer",
    title_en: "My Journey as a Developer: From Zero to Production",
    title_vi: "Hành Trình Của Tôi Như Một Nhà Phát Triển: Từ Không Đến Production",
    description_en:
      "A personal story about my development journey, lessons learned, and challenges overcome.",
    description_vi:
      "Một câu chuyện cá nhân về hành trình phát triển của tôi, những bài học đã học và những thách thức đã vượt qua.",
    content_en: `
# My Journey as a Developer

When I started learning programming, I had no idea where it would lead me. Today, I want to share my story.

## The Beginning

I started with basic HTML and CSS, struggling to understand the concepts. But I didn't give up.

## The Growth

Through multiple projects and countless hours of learning, I grew as a developer. Each project taught me something new.

## Key Lessons Learned

1. **Consistency is Key**: Regular practice beats sporadic intense learning
2. **Build Real Projects**: Theory alone isn't enough; build things
3. **Embrace Failures**: Every bug is a learning opportunity
4. **Community Matters**: Learn from others and share your knowledge

## Looking Forward

I continue to evolve as a developer, always seeking to improve and learn new technologies.

The journey doesn't end here—it's just beginning.
    `,
    content_vi: `
# Hành Trình Của Tôi Như Một Nhà Phát Triển

Khi tôi bắt đầu học lập trình, tôi không biết nó sẽ dẫn tôi đi đâu. Hôm nay, tôi muốn chia sẻ câu chuyện của tôi.

## Khởi Đầu

Tôi bắt đầu với HTML và CSS cơ bản, cố gắng hiểu các khái niệm. Nhưng tôi không từ bỏ.

## Sự Phát Triển

Thông qua nhiều dự án và vô số giờ học tập, tôi phát triển như một nhà phát triển. Mỗi dự án dạy cho tôi điều gì đó mới.

## Những Bài Học Chính

1. **Tính Nhất Quán Là Chìa Khóa**: Thực hành thường xuyên hơn hơn là học tập dữ dội thất thường
2. **Xây Dựng Các Dự Án Thực**: Lý thuyết một mình là chưa đủ; hãy xây dựng những thứ
3. **Nắm Lấy Thất Bại**: Mỗi lỗi là một cơ hội học tập
4. **Cộng Đồng Quan Trọng**: Học hỏi từ người khác và chia sẻ kiến thức của bạn

## Nhìn Về Phía Trước

Tôi tiếp tục phát triển như một nhà phát triển, luôn tìm cách cải thiện và học các công nghệ mới.

Hành trình không kết thúc ở đây—nó chỉ mới bắt đầu.
    `,
    category: "experience",
    tags: ["journey", "learning", "personal"],
    date: "2024-02-01",
    readTime: 7,
    featured: true,
  },
  {
    id: "4",
    slug: "challenges-in-fullstack-development",
    title_en: "Challenges I Faced in Full-Stack Development",
    title_vi: "Những Thách Thức Tôi Gặp Phải Trong Phát Triển Full-Stack",
    description_en:
      "Discussing the real challenges and how I overcame them in building full-stack applications.",
    description_vi:
      "Thảo luận về những thách thức thực tế và cách tôi vượt qua chúng khi xây dựng các ứng dụng full-stack.",
    content_en: `
# Challenges in Full-Stack Development

Building full-stack applications comes with unique challenges. Let me share what I've learned.

## Frontend Challenges

### State Management
Managing state across large applications is complex. Redux, Zustand, and Context API each have trade-offs.

### Performance Optimization
Building fast, responsive UIs requires careful optimization and understanding of React's rendering model.

## Backend Challenges

### Database Design
Designing efficient database schemas is critical. Proper indexing and relationship design matter greatly.

### API Design
Creating intuitive, scalable APIs requires planning and foresight.

## DevOps & Deployment

### Continuous Integration
Setting up proper CI/CD pipelines ensures code quality and smooth deployments.

## Lessons Learned

1. Plan before you code
2. Test thoroughly
3. Document your decisions
4. Monitor your applications in production
    `,
    content_vi: `
# Những Thách Thức Tôi Gặp Phải Trong Phát Triển Full-Stack

Xây dựng các ứng dụng full-stack mang lại những thách thức độc đáo. Hãy để tôi chia sẻ những gì tôi đã học được.

## Thách Thức Frontend

### Quản Lý Trạng Thái
Quản lý trạng thái trên các ứng dụng lớn là phức tạp. Redux, Zustand, và Context API mỗi cái có những ưu nhược điểm.

### Tối Ưu Hóa Hiệu Suất
Xây dựng các UI nhanh, phản hồi đòi hỏi tối ưu hóa cẩn thận và hiểu biết về mô hình rendering của React.

## Thách Thức Backend

### Thiết Kế Cơ Sở Dữ Liệu
Thiết kế các schema cơ sở dữ liệu hiệu quả là rất quan trọng. Lập chỉ mục thích hợp và thiết kế quan hệ rất quan trọng.

### Thiết Kế API
Tạo các API trực quan, có khả năng mở rộng đòi hỏi lập kế hoạch và tầm nhìn xa.

## DevOps & Triển Khai

### Tích Hợp Liên Tục
Thiết lập các quy trình CI/CD thích hợp đảm bảo chất lượng mã và triển khai suôn sẻ.

## Những Bài Học

1. Lên kế hoạch trước khi viết code
2. Kiểm tra kỹ lưỡng
3. Ghi chép các quyết định của bạn
4. Giám sát các ứng dụng của bạn trong production
    `,
    category: "experience",
    tags: ["fullstack", "challenges", "learning"],
    date: "2024-02-10",
    readTime: 12,
  },
]
