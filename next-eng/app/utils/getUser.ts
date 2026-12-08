const USER_KEY = 'user'


export const getUser = () => {
  if (typeof window === 'undefined') return null

  const url = new URL(window.location.href)
  const userFromUrl = url.searchParams.get(USER_KEY)

  if (userFromUrl !== null) {
    localStorage.setItem(USER_KEY, userFromUrl)
    url.searchParams.delete(USER_KEY)
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`)
  }

  return localStorage.getItem(USER_KEY)
}
