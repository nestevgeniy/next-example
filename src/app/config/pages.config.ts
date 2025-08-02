export const rootPagesConfig = {
    home: () => '/',
    profileServer: (username: string) => `/profileServer/${username}`,
    profileClient: (username: string) => `/profileClient/${username}`,
    login: () => '/login',
    tagClient: () => '/tagClient',
    tagServer: () => '/tagServer',
    shop: () => '/shop',
    about: () => '/about',
}

export const shopPagesConfig = {
    SSR: () => '/shop/SSR',
    SSG: () => '/shop/SSG',
    ISR: () => '/shop/ISR',
}
