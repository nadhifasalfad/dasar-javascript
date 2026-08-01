function fibonacci(n) {
  //basis rekursi
  if (n === 0) {
    return 0;
  }
  if (n === 1) {
    return 1;
  }
  //rekursi
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
