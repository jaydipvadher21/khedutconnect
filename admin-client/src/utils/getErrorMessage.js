export default function getErrorMessage(err, fallback = "Something went wrong") {
  if (err.response?.data?.message) {
    return err.response.data.message;
  }
  if (!err.response) {
    return "Cannot connect to server. Start the backend with: cd server && npm run dev";
  }
  return fallback;
}
