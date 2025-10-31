export type REQUIRED_LEVEL = {
    REQUIRED: 0, // Bắt buộc
    NOT_REQUIRED: 1, // Không bắt buộc
    NO_NEED: 2 // Không yêu cầu
}

export type ROLE = {
    USER: 'USER',
    ADMIN: 'ROLE_ADMIN',
    CITY: 'ROLE_CITY',
    DISTRICT: 'ROLE_DISTRICT',
    VILLAGE: 'ROLE_VILLAGE',
    HAMLET: 'ROLE_HAMLET'
}

export type TYPE_FORM = {
    IMAGE: 'IMAGE',
    DOC: 'DOC',
    LINK: 'LINK'
}