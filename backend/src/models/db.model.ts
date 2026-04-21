enum role {
    admin = "admin",
    user = "user"
}

enum vote {
    like = 1,
    dislike = -1
}

export interface User {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role : role;
    avatar : string;
    isActive : typeof Boolean;
    favoriteBooks : attends ;
    whishlist : attends ;
    votes : {
        bookId : string;
        vote : vote;
    };
    resetPasswordToken : string;
    resetPasswordExpires : Date;
    createdAt : Date;
    updatedAt : Date;
}