export enum LocalStorageKeys {
    ACCESS_TOKEN = 'accessToken',
    REFRESH_TOKEN = 'refreshToken',
}

export enum UserStatus {
    PENDING_VALIDATION = 1,
    ACTIVE = 2,
}

export enum OrderStatus {
    PENDING = 1,
    PROCESSING = 2,
    SHIPPED = 3,
    DELIVERED = 4,
    CANCELLED = 5,
}

export enum PublicRoutes {
    LOGIN = '/login',
    CREATE_ACCOUNT = '/criar-conta',
    PRODUCTS = '/produtos',
    RECOVER_PASSWORD = '/recuperar-senha',
    RECOVER_PASSWORD_SUCCESS = '/recuperar-senha/sucesso',
    RECOVER_PASSWORD_CHANGE_PASSWORD = '/recuperar-senha/trocar-senha',
}

export enum PrivateRoutes {
    CART = '/carrinho',
    CONTA = '/conta',
    CHECKOUT = '/checkout',
    CHECKOUT_SUCCESS = '/checkout/sucesso',
    ORDERS = '/pedidos',
}

export enum RecoverPasswordStep {
    FIRST = 1,
    SECOND = 2,
}
