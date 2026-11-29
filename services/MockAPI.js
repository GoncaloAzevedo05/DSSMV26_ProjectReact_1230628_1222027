export function makeMockRequest(data, success, failure, shouldFail = false) {
  setTimeout(() => {
    if (shouldFail) {
      failure('Não foi possível carregar as críticas.');
    } else {
      success(data);
    }
  }, 1000);
}
