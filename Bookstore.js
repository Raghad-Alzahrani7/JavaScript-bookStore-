//  تخزين الكتب [ID, Title, Author, Price, Quantity]
 let books = [
    ["1","Start with why","Simon Sinek",80.0,13],
    ["2","But how do it know","	J. Clark Scott",59.9,22],
    ["3","Clean Code","Robert Cecil Martin",50.0,5],
    ["4","Zero to One","Peter Thiel",45.0,12],
    ["5","You don't know JS","	Kyle Simpson",39.9,9]
 ];

 // اضافة كتاب 
 function addBook(id, title, author, price, quantity){
    books.push([id, title, author, price, quantity]);
 }

 // عرض الكتب  
 function displayBooks() {
  console.log("=== قائمة الكتب ===");
  for (let i = 0; i < books.length; i++) {
    let book = books[i];
    console.log("---------------");
    console.log("ID: " + book[0]);
    console.log("Title: " + book[1]);
    console.log("Author: " + book[2]);
    console.log("Price: " + book[3]);
    console.log("Quantity: " + book[4]);
  }
}

// تعديل كتاب
function editBook(id, newTitle, newAuthor, newPrice, newQty){
    for (let i = 0; i < books.length; i++) {
       if (books[i][0] == id){
        books[i][1] = newTitle;
        books[i][2] = newAuthor;
        books[i][3] = parseFloat(newPrice);
        books[i][4] = parseInt(newQty);
        console.log("تم تعديل الكتاب")
        return;
      }
        
    }
      console.log("لم يتم العثور على الكتاب.");

}

// حذف كتاب
function deleteBook(id) {
  for (let i = 0; i < books.length; i++) {
    if (books[i][0] === id) {
      books.splice(i, 1);
      console.log(" تم حذف الكتاب.");
      return;
    }
  }
  console.log("الكتاب غير موجود.");
}

// بحث id
function searchById(id) {
    for (let i= 0; i< books.length; i++) {
        if (books[i][0] === id) {
            printInfo(books[i]);
            return;
        }    
    }
     console.log(" لم يتم العثور على كتاب بالرقم " + id);
}

// بحث بالعنوان
function searchByTitle(title) {
  let found = false;
  for (let i = 0; i < books.length; i++) {
    if (books[i][1].toLowerCase() === title.toLowerCase()) {
      printBook(books[i]);
      found = true;
      break; // إذا تريد البحث عن أول تطابق فقط
    }
  }
  if (!found) {
    console.log("لم يتم العثور على كتاب بالعنوان '" + title + "'");
  }
}

// بحث بالمؤلف
function searchByAuthor(author) {
  let found = false;
  for (let i = 0; i < books.length; i++) {
    if (books[i][2].toLowerCase() === author.toLowerCase()) {
      printBook(books[i]);
      found = true;
    }
  }
  if (!found) {
    console.log(" لم يتم العثور على كتب للمؤلف '" + author + "'");
  }
}

// طباعة معلومات كتاب
function printBook(book) {
  console.log(`📘 ID: ${book[0]}, Title: ${book[1]}, Author: ${book[2]}, Price: ${book[3]}, Quantity: ${book[4]}`);
}

function sellBook(bookTitle, quantityRequested, customerBalance) {
  // البحث عن الكتاب بالعنوان
  let book = null;
  for (let i = 0; i < books.length; i++) {
    if (books[i][1].toLowerCase() === bookTitle.toLowerCase()) {
      book = books[i];
      break;
    }
  }

  // تحقق من توفر الكتاب
  if (!book) {
    console.log(`❌ الكتاب بعنوان "${bookTitle}" غير متوفر.`);
    return;
  }

  // تحقق من توفر الكمية المطلوبة
  if (book[4] < quantityRequested) {
    console.log(`❌ الكمية المطلوبة (${quantityRequested}) غير متوفرة في المخزن. الكمية المتوفرة: ${book[4]}`);
    return;
  }

  // تحقق من كفاية رصيد العميل
  const totalPrice = book[3] * quantityRequested;
  if (customerBalance < totalPrice) {
    console.log(`❌ الرصيد (${customerBalance}) غير كافٍ لشراء الكمية المطلوبة. السعر الإجمالي: ${totalPrice}`);
    return;
  }

  // خصم الكمية من المخزون
  book[4] -= quantityRequested;

  // طباعة الفاتورة
  console.log("=== فاتورة البيع ===");
  console.log(`📖 الكتاب: ${book[1]}`);
  console.log(`✍️ المؤلف: ${book[2]}`);
  console.log(`💰 السعر للوحدة: ${book[3]}`);
  console.log(`📦 الكمية المباعة: ${quantityRequested}`);
  console.log(`💵 السعر الإجمالي: ${totalPrice}`);
  console.log("===================");
}


// عرض كل الكتب
//displayBooks();

// استعلام بالعنوان
searchByTitle("Clean Code");

// بيع كتاب
sellBook("Clean Code", 2, 150);

// تعديل كتاب
editBook("3", "Clean Code - Updated", "Robert C. Martin", 55, 10);

// إضافة كتاب
addBook("6", "Atomic Habits", "James Clear", 60, 8);

// حذف كتاب
deleteBook("6");