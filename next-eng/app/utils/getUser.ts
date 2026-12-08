const USER_KEY = 'user'


export const getUser = () => {
  if (typeof window === 'undefined') return null

  return localStorage.getItem(USER_KEY)
}
