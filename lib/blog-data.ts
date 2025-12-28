export interface BlogPost {
  id: string
  slug: string
  title: string
  titleVi: string
  description: string
  descriptionVi: string
  author: string
  date: string
  readingTime: number
  tags: string[]
  category: string
  content: string
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "javascript-loops",
    title: "JavaScript Loops — Thinking, Syntax and Best Practices",
    titleVi: "Vòng lặp trong JavaScript — Tư duy, cú pháp và best practices",
    description:
      "Not just syntax: how to use loops effectively, avoid common mistakes, and optimize performance in web applications.",
    descriptionVi:
      "Không chỉ là cú pháp: cách dùng vòng lặp hiệu quả, tránh lỗi phổ biến và tối ưu hoá hiệu năng trong ứng dụng web.",
    author: "Thái Thiên Thuận",
    date: "2025-12-27",
    readingTime: 6,
    tags: ["javascript", "loops", "performance", "best-practices"],
    category: "JavaScript",
    content: `## Tại sao vòng lặp quan trọng?

Trong lập trình, vòng lặp là một trong những công cụ cơ bản nhất. Chúng cho phép bạn lặp lại một đoạn mã nhiều lần - hoặc một số lần nhất định, hoặc cho đến khi một điều kiện được thỏa mãn. Nắm vững vòng lặp ảnh hưởng trực tiếp đến hiệu suất, độ tin cậy và khả năng đọc hiểu của code.

## Các loại vòng lặp cơ bản

### while — Khi bạn biết điều kiện dừng

Vòng lặp while chạy miễn là điều kiện còn đúng. Dùng nó khi bạn không biết trước chính xác số lần lặp.

\`\`\`js
let n = 0;
while (n < 91) {
  console.log(n);
  n += 10;
}
\`\`\`

Khi nào dùng: Điều kiện dừng thay đổi dựa trên các giá trị bên trong vòng lặp.

### do...while — Luôn chạy ít nhất một lần

Vòng lặp này thực thi đoạn mã trước, sau đó kiểm tra điều kiện.

\`\`\`js
let isOver;
let counter = 1;
do {
  isOver = !confirm(\`[\${counter++}] Tiếp tục vòng lặp?\`);
} while (!isOver);
\`\`\`

### for — Vòng lặp cổ điển

Hoàn hảo khi bạn biết số lần lặp hoặc muốn gom khởi tạo, điều kiện và bước nhảy vào một chỗ.

\`\`\`js
for (let i = 0; i < values.length; i++) {
  sum += values[i];
}
\`\`\`

Lợi ích: Toàn bộ logic điều khiển vòng lặp nhìn rõ trong phần khai báo.

### for...of — Lặp qua các giá trị

Đây là cách hiện đại để lặp qua mảng và các iterable mà không cần lo về chỉ số.

\`\`\`js
for (let num of [10, 30, 50, 100]) {
  sum += num;
}
\`\`\`

Ưu điểm: Sạch sẽ, ít lỗi liên quan đến chỉ số.

### for...in — Lặp qua khóa object

Dùng cách này đặc biệt cho các thuộc tính của object.

\`\`\`js
let user = {name: "Calvin", age: 66};
for (let key in user) {
  console.log(\`\${key} -> \${user[key]}\`);
}
\`\`\`

Cảnh báo: for...in bao gồm cả các thuộc tính có thể liệt kê được từ prototype - dùng nó cho object, không phải mảng.

## break và continue

Trong vòng lặp, break dừng hoàn toàn, continue bỏ qua lần lặp hiện tại.

\`\`\`js
for (let i = 0; i < 10; i++) {
  if (i === 3) continue;
  if (i === 7) break;
  console.log(i);
}
\`\`\`

## Tối ưu hoá hiệu suất

Tránh các lỗi phổ biến:
- Không gọi length trong điều kiện vòng lặp (lặp lại tính toán)
- Không tạo function bên trong vòng lặp
- Dùng const/let, không var
- Tránh closure không cần thiết

\`\`\`js
// Tốt
const len = arr.length;
for (let i = 0; i < len; i++) {
  console.log(arr[i]);
}

// Kém
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
\`\`\`

## Kết luận

Vòng lặp là công cụ mạnh mẽ khi sử dụng đúng cách. Chọn loại vòng lặp phù hợp, tránh những lỗi phổ biến và luôn nghĩ đến hiệu suất là chìa khóa để viết code JavaScript tốt.`,
  },
  {
    id: "2",
    slug: "methods-this-context",
    title: "Methods & This — Object Context and Binding",
    titleVi: "Phương thức & This — Ngữ cảnh Object và Binding",
    description:
      "Understand how 'this' works in different contexts, common mistakes, and modern solutions like arrow functions.",
    descriptionVi:
      "Hiểu 'this' hoạt động như thế nào trong các ngữ cảnh khác nhau, những lỗi phổ biến, và giải pháp hiện đại.",
    author: "Thái Thiên Thuận",
    date: "2025-12-27",
    readingTime: 5,
    tags: ["javascript", "this", "methods", "binding"],
    category: "JavaScript",
    content: `## This là gì?

Từ khóa this đề cập đến object mà phương thức được gọi trên đó. Nó rất quan trọng nhưng cũng dễ gây nhầm lẫn.

## Các ngữ cảnh khác nhau

### Trong global scope
\`\`\`js
function showThis() {
  console.log(this); // window (trong browser) hoặc global (Node.js)
}
\`\`\`

### Trong phương thức của object
\`\`\`js
const person = {
  name: "Alice",
  greet() {
    console.log(this.name); // "Alice"
  }
};
person.greet(); // this = person
\`\`\`

### Arrow function — không có this riêng
\`\`\`js
const person = {
  name: "Bob",
  greet: () => {
    console.log(this); // this từ scope ngoài, không phải person
  }
};
\`\`\`

## Call, Apply, Bind

Ba phương thức để kiểm soát this:

\`\`\`js
function introduce(greeting) {
  console.log(\`\${greeting}, tôi là \${this.name}\`);
}

const person = { name: "Charlie" };

// call: gọi ngay lập tức
introduce.call(person, "Xin chào");

// apply: giống call nhưng dùng mảng cho arguments
introduce.apply(person, ["Hola"]);

// bind: trả về hàm mới với this được gắn
const boundIntro = introduce.bind(person);
boundIntro("Howdy");
\`\`\`

## Lỗi phổ biến

### Mất ngữ cảnh khi pass callback
\`\`\`js
const user = {
  name: "Dave",
  showName() {
    console.log(this.name);
  }
};

// SAI: this không còn là user
setTimeout(user.showName, 1000);

// ĐÚNG: dùng bind hoặc arrow function
setTimeout(() => user.showName(), 1000);
setTimeout(user.showName.bind(user), 1000);
\`\`\`

## Kết luận

Hiểu this là điều bắt buộc để viết JavaScript an toàn. Sử dụng arrow function, bind, hoặc call/apply để kiểm soát ngữ cảnh.`,
  },
  {
    id: "3",
    slug: "deep-vs-shallow-clone",
    title: "Deep vs Shallow Clone — Safe Object Copying in Real Applications",
    titleVi: "Deep vs Shallow Clone — Copy Object An Toàn Trong Ứng Dụng Thực Tế",
    description:
      "Learn the difference between shallow and deep cloning, how shared references cause bugs, and practical solutions.",
    descriptionVi:
      "Tìm hiểu sự khác biệt giữa shallow và deep cloning, cách tham chiếu chia sẻ gây lỗi, và giải pháp thực tế.",
    author: "Thái Thiên Thuận",
    date: "2025-12-27",
    readingTime: 6,
    tags: ["javascript", "objects", "cloning", "best-practices"],
    category: "JavaScript",
    content: `## Tại sao Clone quan trọng?

Khi bạn copy một object bằng = hoặc spread operator, bạn chỉ copy tham chiếu, không phải dữ liệu. Điều này gây lỗi subtree khi modify object.

## Shallow Clone — Chỉ copy tầng đầu

\`\`\`js
const original = { name: "Alice", address: { city: "HCM" } };

// Shallow clone
const shallow = { ...original };
shallow.name = "Bob"; // không ảnh hưởng original.name
shallow.address.city = "Hanoi"; // ảnh hưởng original.address.city!
\`\`\`

Shallow clone chỉ copy properties tầng đầu. Nested objects vẫn chia sẻ tham chiếu.

## Deep Clone — Copy toàn bộ cấu trúc

\`\`\`js
// Cách 1: JSON (dễ nhất, nhưng mất hàm & undefined)
const deep1 = JSON.parse(JSON.stringify(original));

// Cách 2: Đệ quy (toàn quyền kiểm soát)
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(deepClone);
  
  const cloned = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}

// Cách 3: Thư viện (lodash)
import { cloneDeep } from "lodash";
const deep3 = cloneDeep(original);
\`\`\`

## Khi nào dùng cái nào?

- Shallow: khi bạn chắc chắn không có nested objects, hoặc chỉ muốn copy tầng ngoài
- Deep: khi làm việc với dữ liệu phức tạp, state management, hoặc tránh side effects

## Kết luận

Lựa chọn shallow hay deep clone ảnh hưởng đến tính an toàn của dữ liệu. Hiểu rõ sự khác biệt giúp tránh bug khó phát hiện.`,
  },
  {
    id: "4",
    slug: "async-programming-callbacks-promises",
    title: "Lập trình bất đồng bộ — Callbacks, Promises và async/await",
    titleVi: "Lập trình bất đồng bộ — Callbacks, Promises và async/await",
    description:
      "Giải thích căn bản & nâng cao về callback bất đồng bộ, XMLHttpRequest, fetch, Promise, Promise utilities (all/any/race), và async/await — kèm ví dụ thực tế.",
    descriptionVi:
      "Giải thích căn bản & nâng cao về callback bất đồng bộ, XMLHttpRequest, fetch, Promise, Promise utilities (all/any/race), và async/await — kèm ví dụ thực tế.",
    content: `## 1. Callback bất đồng bộ — ý tưởng cơ bản

Trong môi trường trình duyệt, bất đồng bộ thường là phản ứng theo sự kiện: timer, thao tác người dùng, hay trả lời từ server. Một callback là hàm bạn truyền để chạy khi sự kiện xảy ra.

Ví dụ đơn giản với setTimeout:

\`\`\`js
let inner = function() {
  console.log('inner 1');
};
let outer = function(callback) {
  console.log('outer 1');
  setTimeout(callback, 1000);
  console.log('outer 2');
};
console.log('test 1');
outer(inner);
console.log('test 2');
\`\`\`

Điểm cần nhớ: callback sẽ chạy khi sự kiện xảy ra — thứ tự xuất hiện khác với mã đồng bộ.

## 2. Tương tác với server: XMLHttpRequest (cổ điển)

XMLHttpRequest là API truyền thống để gửi HTTP request. Cấu trúc cơ bản:

\`\`\`js
const value = 200;
let request = new XMLHttpRequest();
request.onload = () => {
  if (request.status === 200) {
    const resp = JSON.parse(request.responseText);
    console.log(\`server: \${value} * \${value} = \${resp.square}\`);
  }
};
request.open('GET', \`/json?value=\${value}\`);
request.send();
\`\`\`

## 3. Promise — nâng cấp rõ ràng cho callback

Promise là một object đại diện cho kết quả tương lai (fulfilled hoặc rejected).

\`\`\`js
let p = new Promise((resolve, reject) => {
  setTimeout(() => resolve(5), 1000);
});
p.then(v => console.log(v))
  .catch(e => console.log(e))
  .finally(() => console.log('settled'));
\`\`\`

## 4. Promise utilities

- Promise.all() — chờ tất cả fulfilled, trả mảng kết quả
- Promise.any() — trả promise fulfilled đầu tiên
- Promise.race() — trả promise (fulfilled hoặc rejected) xuất hiện sớm nhất

## 5. fetch — API promise-native cho HTTP

\`\`\`js
const value = 200;
fetch(\`/json?value=\${value}\`)
  .then(resp => resp.json())
  .then(data => console.log(\`server: \${value} * \${value} = \${data.square}\`));
\`\`\`

## 6. async/await — viết như đồng bộ, chạy bất đồng bộ

\`\`\`js
async function getSquare(v) {
  try {
    const response = await fetch(\`/json?value=\${v}\`);
    const data = await response.json();
    console.log(\`server: \${v} * \${v} = \${data.square}\`);
  } catch (err) {
    console.log('request failed', err);
  }
}
getSquare(200);
\`\`\`

## 7. Khi chọn công cụ nào?

Callback: đơn giản, event handler ngắn; nhưng tránh dùng khi cần chuỗi thao tác.

Promise/fetch: tốt cho workflows HTTP; dễ kết hợp.

async/await: dùng khi muốn code đọc như đồng bộ; hợp nhất logic, dễ test.

## 8. Kết luận

Hiểu rõ callback, Promise và async/await giúp bạn thiết kế code bất đồng bộ rõ ràng, dễ test và bảo trì. Phần lớn code thực tế ngày nay dùng async/await vì cú pháp gần gũi và dễ đọc.`,
    category: "JavaScript",
    tags: ["javascript", "async", "promises", "fetch"],
    readingTime: 7,
    author: "Thái Thiên Thuận",
    date: "2025-12-27",
  },
  {
    id: "5",
    slug: "closures-and-factory",
    title: "Closure & Factory trong JavaScript — Hiểu nhanh bằng ví dụ thực tế",
    titleVi: "Closure & Factory trong JavaScript — Hiểu nhanh bằng ví dụ thực tế",
    description:
      "Giải thích closure (đóng) và factory pattern, kèm ví dụ thực tế để dùng trong project web. Tập trung vào tư duy và ứng dụng.",
    descriptionVi:
      "Giải thích closure (đóng) và factory pattern, kèm ví dụ thực tế để dùng trong project web. Tập trung vào tư duy và ứng dụng.",
    content: `## 1. Ý tưởng cốt lõi

Closure là cơ chế hàm nhớ môi trường nơi hàm được định nghĩa — tức là: một hàm có thể truy cập biến nằm ngoài phạm vi cục bộ của nó, và giá trị của những biến đó được giữ lại giữa các lần gọi.

Factory là một mẫu thiết kế (pattern): một hàm tạo và trả về object mới mỗi lần gọi.

## 2. So sánh nhanh: global vs local vs closure

Biến global có vấn đề: bất kỳ đoạn code nào cũng có thể sửa đổi, dễ gây lỗi.

\`\`\`js
let counter = 0;
function tickGlobal() {
  return ++counter;
}
console.log(tickGlobal()); // 1
console.log(tickGlobal()); // 2
\`\`\`

Biến local không giữ trạng thái giữa các lần gọi:

\`\`\`js
function tickLocal() {
  let counter = 0;
  return ++counter;
}
console.log(tickLocal()); // 1
console.log(tickLocal()); // 1
\`\`\`

Closure: giữ trạng thái mà không dùng biến global:

\`\`\`js
function createTick() {
  let counter = 10;
  return function () {
    return ++counter;
  };
}
const tick = createTick();
console.log(tick()); // 11
console.log(tick()); // 12
\`\`\`

Kết luận: closure cho phép hàm "mang theo" môi trường mặc dù createTick đã kết thúc.

## 3. Ứng dụng thực tế — private state và API nhỏ

Closure thường dùng để:
- Giấu state (private): tạo thuộc tính chỉ truy cập qua method
- Đóng gói logic: factory trả object có method dùng biến cục bộ
- Module pattern: export API mà giữ private helper function/data

Ví dụ factory + closure (private property):

\`\`\`js
function createColoredPoint(x, y, color) {
  let _color = color;
  return {
    x,
    y,
    getColor() { return _color; },
    setColor(c) { _color = c; }
  };
}

const p = createColoredPoint(1,1,"red");
console.log(p.getColor()); // "red"
console.log(p._color); // undefined
p.setColor("blue");
console.log(p.getColor()); // "blue"
\`\`\`

## 4. Ví dụ thực tế — counter module

\`\`\`js
function createCounter(initial = 0) {
  let value = initial;
  return {
    inc() { value++; return value; },
    dec() { value--; return value; },
    get() { return value; }
  };
}

const c = createCounter(5);
console.log(c.inc()); // 6
console.log(c.get()); // 6
\`\`\`

Áp dụng thực tế: session-local counters, retry counters, unique id generators, throttling windows.

## 5. Pitfalls (những điều cần lưu ý)

Memory leaks: closure giữ tham chiếu tới môi trường — nếu môi trường lớn mà hàm vẫn được tham chiếu, bộ nhớ không được thu hồi. Giải pháp: tránh lưu trữ dữ liệu không cần thiết trong closure; null hoá tham chiếu khi không dùng.

Hiểu sai phạm vi: closure không phải là "biến global thân thiện" — phải hiểu scope chain để tránh lỗi.

this vs closure: this được thiết lập khi gọi hàm; closure dùng biến lexical, không liên quan this.

## 6. Best practices

Dùng closure khi cần private state cho một API nhỏ.

Không lưu dữ liệu lớn trong scope closure nếu object có thể sống lâu.

Nếu cần nhiều instance tương tự, dùng factory để mỗi instance có môi trường riêng.

Khi code phức tạp, document rõ: "state private nằm ở closure" để reviewer hiểu thiết kế.

## 7. Kết luận

Closure và factory pattern là công cụ mạnh để tạo code modular, bảo mật state, và tránh lỗi. Nắm vững chúng sẽ nâng cao kỹ năng thiết kế JavaScript của bạn.`,
    category: "JavaScript",
    tags: ["javascript", "closure", "factory", "design-patterns"],
    readingTime: 5,
    author: "Thái Thiên Thuận",
    date: "2025-12-27",
  },
  {
    id: "6",
    slug: "prototypes-inheritance",
    title: "Prototypes & Inheritance — JavaScript's Object Model",
    titleVi: "Prototypes & Thừa Kế — Mô Hình Object Của JavaScript",
    description: "Understand prototype chains, inheritance patterns, and how they shape JavaScript design.",
    descriptionVi: "Hiểu chuỗi prototype, các mô hình thừa kế, và cách chúng định hình thiết kế JavaScript.",
    author: "Thái Thiên Thuận",
    date: "2025-12-27",
    readingTime: 6,
    tags: ["javascript", "prototypes", "inheritance", "oop"],
    category: "JavaScript",
    content: `## Prototype là gì?

Mỗi object trong JavaScript có một prototype - một object khác mà nó kế thừa thuộc tính và phương thức từ đó.

## Prototype chain

\`\`\`js
const animal = {
  speak() { console.log("Sound"); }
};

const dog = Object.create(animal);
dog.breed = "Labrador";

dog.speak(); // "Sound" — được kế thừa từ animal
\`\`\`

Khi bạn truy cập một thuộc tính, JavaScript tìm kiếm:
1. Trên chính object đó
2. Trên prototype của nó
3. Tiếp tục lên chuỗi cho đến khi tìm thấy hoặc null

## Constructor function

\`\`\`js
function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  console.log(\`\${this.name} speaks\`);
};

const dog = new Animal("Rex");
dog.speak(); // "Rex speaks"
\`\`\`

## Class syntax (hiện đại)

\`\`\`js
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(\`\${this.name} speaks\`);
  }
}

class Dog extends Animal {
  bark() {
    console.log(\`\${this.name} barks!\`);
  }
}

const myDog = new Dog("Buddy");
myDog.speak(); // "Buddy speaks"
myDog.bark(); // "Buddy barks!"
\`\`\`

## Lỗi phổ biến

Không hiểu prototype chain dẫn đến:
- Thay đổi prototype làm ảnh hưởng tất cả instance
- Hoài nghi về performance khi kế thừa sâu

## Kết luận

Prototypes là nền tảng của OOP trong JavaScript. Dù dùng class hay function constructor, hiểu prototype chain giúp viết code an toàn và hiệu quả.`,
  },
  {
    id: "7",
    slug: "user-interaction-events",
    title: "User Interaction & Events — Building Responsive Web Apps",
    titleVi: "Tương Tác Người Dùng & Sự Kiện — Xây Dựng Ứng Dụng Web Phản Ứng",
    description: "Understand event handling, event delegation, and best practices for interactive web applications.",
    descriptionVi: "Hiểu cách xử lý sự kiện, event delegation, và best practices cho ứng dụng web tương tác.",
    author: "Thái Thiên Thuận",
    date: "2025-12-27",
    readingTime: 5,
    tags: ["javascript", "events", "dom", "user-interaction"],
    category: "JavaScript",
    content: `## Sự kiện là gì?

Sự kiện là một hành động hoặc sự xuất hiện mà DOM nhận biết (click, hover, input, ...). Bạn lắng nghe sự kiện bằng addEventListener.

## Thêm event listener

\`\`\`js
const button = document.getElementById("myButton");

button.addEventListener("click", (event) => {
  console.log("Button clicked!");
  console.log(event.target); // phần tử được click
});
\`\`\`

## Event delegation — Xử lý hiệu quả

Thay vì lắng nghe mỗi phần tử, hãy lắng nghe phần tử cha và kiểm tra target.

\`\`\`js
const list = document.getElementById("itemList");

list.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    console.log("Clicked item:", event.target.textContent);
  }
});
\`\`\`

Lợi ích: Hiệu suất tốt hơn khi có nhiều phần tử, xử lý động được dễ dàng.

## Các loại sự kiện phổ biến

- Mouse: click, dblclick, mouseover, mouseout, mousedown, mouseup
- Keyboard: keydown, keyup, keypress
- Form: input, change, submit, focus, blur
- Window: load, scroll, resize

## Event object

\`\`\`js
button.addEventListener("click", (event) => {
  console.log(event.type); // "click"
  console.log(event.target); // phần tử được click
  console.log(event.currentTarget); // phần tử có listener
  event.preventDefault(); // ngừng hành động mặc định
  event.stopPropagation(); // dừng lan truyền sự kiện
});
\`\`\`

## Kết luận

Hiểu sự kiện và event delegation là nền tảng để xây dựng ứng dụng web tương tác mượt mà và hiệu quả.`,
  },
  {
    id: "8",
    slug: "loop-performance-optimization",
    title: "Loop Performance Optimization — Processing Large Data Efficiently",
    titleVi: "Tối Ưu Hiệu Suất Vòng Lặp — Xử Lý Dữ Liệu Lớn Hiệu Quả",
    description:
      "Learn optimization techniques for loops when processing large datasets and understand performance tradeoffs.",
    descriptionVi: "Học các kỹ thuật tối ưu vòng lặp khi xử lý tập dữ liệu lớn và hiểu các tradeoff về hiệu suất.",
    author: "Thái Thiên Thuận",
    date: "2025-12-28",
    readingTime: 7,
    tags: ["javascript", "performance", "optimization", "loops", "data"],
    category: "JavaScript",
    content: `## Tại sao hiệu suất vòng lặp quan trọng?

Khi xử lý hàng triệu dòng dữ liệu, một vòng lặp không được tối ưu có thể khiến ứng dụng bị giật lag, hoặc thậm chí timeout. Hiểu cách tối ưu vòng lặp là dấu hiệu của một lập trình viên chuyên nghiệp.

## Benchmark — Đo lường thực tế

Trước khi tối ưu, luôn đo lường:

\`\`\`js
console.time("loop");
for (let i = 0; i < 1000000; i++) {
  // xử lý
}
console.timeEnd("loop");
\`\`\`

Hoặc dùng performance.now():

\`\`\`js
const start = performance.now();
// mã cần đo
const end = performance.now();
console.log(\`Thời gian: \${end - start}ms\`);
\`\`\`

## Lỗi 1: Tính length trong mỗi vòng lặp

\`\`\`js
// KÉM: tính arr.length mỗi lần
for (let i = 0; i < arr.length; i++) {
  // ...
}

// TỐT: lưu length vào biến
const len = arr.length;
for (let i = 0; i < len; i++) {
  // ...
}
\`\`\`

Hiệu suất chênh lệch hàng chục phần trăm với tập lớn.

## Lỗi 2: Tạo hàm bên trong vòng lặp

\`\`\`js
// KÉM: tạo hàm mỗi lần lặp
for (let i = 0; i < arr.length; i++) {
  const double = (x) => x * 2;
  result.push(double(arr[i]));
}

// TỐT: tạo hàm trước
const double = (x) => x * 2;
for (let i = 0; i < arr.length; i++) {
  result.push(double(arr[i]));
}

// TỐT HƠN: dùng map
const result = arr.map((x) => x * 2);
\`\`\`

## Lỗi 3: Truy cập object/array lồng nhau trong vòng lặp

\`\`\`js
// KÉM: truy cập arr.data và obj.prefix mỗi lần
for (let i = 0; i < arr.data.length; i++) {
  console.log(obj.prefix + arr.data[i]);
}

// TỐT: cache các giá trị
const data = arr.data;
const len = data.length;
const prefix = obj.prefix;
for (let i = 0; i < len; i++) {
  console.log(prefix + data[i]);
}
\`\`\`

## Chọn loại vòng lặp đúng

\`\`\`js
// for — nhanh nhất
for (let i = 0; i < len; i++) { }

// while — tương tự for
let i = 0;
while (i < len) { i++; }

// forEach — chậm hơn do callback overhead
arr.forEach((item) => { });

// for...of — chậm hơn, nhưng sạch sẽ
for (const item of arr) { }

// map/filter/reduce — thiết kế tối ưu, dễ đọc
arr.map((x) => x * 2).filter((x) => x > 10);
\`\`\`

## Parallel processing — Khi được

Nếu xử lý độc lập, xem xét Web Workers hoặc async batching:

\`\`\`js
// Xử lý trong batch để không block UI
async function processBatch(items, batchSize = 100) {
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    await new Promise(resolve => setTimeout(resolve, 0)); // yield
    batch.forEach(process);
  }
}
\`\`\`

## Kết luận

Tối ưu hiệu suất vòng lặp không phức tạp: cache giá trị, tạo function trước, chọn loại vòng lặp đúng. Với những thay đổi nhỏ này, bạn có thể tăng tốc độ 10-100x khi xử lý dữ liệu lớn.`,
  },
  {
    id: "9",
    slug: "practical-regex-validation",
    title: "Practical RegExp & JSON — Parsing, Validation & Data Extraction for Web Apps",
    titleVi: "RegExp & JSON Thực Tế — Parsing, Validation & Trích Xuất Dữ Liệu Cho Web Apps",
    description:
      "Master real-world regex patterns and JSON handling for input validation, data extraction, and security.",
    descriptionVi:
      "Nắm vững các pattern regex thực tế và JSON handling cho validation dữ liệu đầu vào, trích xuất dữ liệu, và bảo mật.",
    author: "Thái Thiên Thuận",
    date: "2025-12-28",
    readingTime: 8,
    tags: ["javascript", "regex", "json", "validation", "security"],
    category: "JavaScript",
    content: `## Tại sao regex & JSON lại quan trọng?

Hầu hết ứng dụng web cần validate input và xử lý dữ liệu JSON từ API. Regex và JSON cùng với nhau tạo thành một bộ công cụ mạnh mẽ để bảo vệ và xử lý dữ liệu an toàn.

## Regex pattern phổ biến

### Email validation

\`\`\`js
const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
console.log(emailRegex.test("user@example.com")); // true
console.log(emailRegex.test("invalid.email")); // false
\`\`\`

### URL validation

\`\`\`js
const urlRegex = /^https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)$/;
console.log(urlRegex.test("https://example.com")); // true
\`\`\`

### Phone number (Việt Nam)

\`\`\`js
const phoneRegex = /^(0|\\+84)[1-9][0-9]{8,9}$/;
console.log(phoneRegex.test("0123456789")); // true
console.log(phoneRegex.test("+84912345678")); // true
\`\`\`

### Password strength

\`\`\`js
// Ít nhất 8 ký tự, chữ hoa, chữ thường, số
const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d\\W]{8,}$/;
console.log(strongPassword.test("Weak")); // false
console.log(strongPassword.test("Strong123")); // true
\`\`\`

### IP Address

\`\`\`js
const ipRegex = /^(\\d{1,3}\\.){3}\\d{1,3}$/;
console.log(ipRegex.test("192.168.1.1")); // true
console.log(ipRegex.test("256.1.1.1")); // true (không validate giá trị)
\`\`\`

## Data extraction với regex

### Tách email từ text

\`\`\`js
const text = "Email: john@example.com, jane@test.org";
const emails = text.match(/[\\w.-]+@[\\w.-]+\\.\\w+/g);
console.log(emails); // ["john@example.com", "jane@test.org"]
\`\`\`

### Tách số điện thoại

\`\`\`js
const text = "Gọi: 0912345678 hoặc 0987654321";
const phones = text.match(/0\\d{9,10}/g);
console.log(phones); // ["0912345678", "0987654321"]
\`\`\`

## JSON parsing an toàn

### Validate trước khi parse

\`\`\`js
function safeJsonParse(jsonString) {
  try {
    const obj = JSON.parse(jsonString);
    return { success: true, data: obj };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

const result = safeJsonParse('{"name": "Alice"}');
console.log(result.data.name); // "Alice"

const bad = safeJsonParse('invalid json');
console.log(bad.error); // "Unexpected token i..."
\`\`\`

### Sử dụng reviver function

\`\`\`js
const jsonString = '{"date": "2025-01-15T10:00:00Z"}';
const obj = JSON.parse(jsonString, (key, value) => {
  if (key === "date") return new Date(value);
  return value;
});
console.log(obj.date instanceof Date); // true
\`\`\`

## XSS prevention khi làm việc với JSON

HTML từ API có thể chứa script độc hại. Luôn escape trước khi render:

\`\`\`js
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

const userInput = '<script>alert("xss")</script>';
const safe = escapeHtml(userInput);
console.log(safe); // &lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;
\`\`\`

## Validation form thực tế

\`\`\`js
function validateForm(formData) {
  const errors = {};

  if (!formData.name || formData.name.trim().length < 2) {
    errors.name = "Tên phải ít nhất 2 ký tự";
  }

  if (!emailRegex.test(formData.email)) {
    errors.email = "Email không hợp lệ";
  }

  if (!strongPassword.test(formData.password)) {
    errors.password = "Mật khẩu quá yếu";
  }

  return Object.keys(errors).length === 0 ? { valid: true } : { valid: false, errors };
}

const formData = {
  name: "Alice",
  email: "alice@example.com",
  password: "Secure123"
};

const validation = validateForm(formData);
console.log(validation); // { valid: true }
\`\`\`

## ReDoS — Regular Expression Denial of Service

Một số regex có thể chậm cực kỳ với dữ liệu đặc biệt:

\`\`\`js
// ĐỘC HẠI: sẽ freeze browser
// const badRegex = /(a+)+b/;
// badRegex.test("aaaaaaaaaaaaaaaaaaaaac");

// TỐT: đơn giản, không back-tracking phức tạp
const goodRegex = /a+b/;
\`\`\`

Luôn test regex với đầu vào lớn và bất thường.

## Best practices

- Validate input ở client (UX) và server (security)
- Test regex với edge cases
- Escape output khi render HTML
- Xử lý JSON error gracefully
- Không tin dữ liệu từ bên ngoài

## Kết luận

Regex và JSON là những công cụ mạnh mẽ nhưng dễ sử dụng sai. Hiểu các pattern phổ biến, biết cách tránh pitfalls, và luôn prioritize bảo mật là chìa khóa để xây dựng ứng dụng web an toàn và đáng tin cậy.`,
  },
]
