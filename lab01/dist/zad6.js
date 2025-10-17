var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var User = /** @class */ (function () {
    function User(name, email) {
        this.name = name;
        this.email = email;
    }
    User.prototype.getDetails = function () {
        return { name: this.name, email: this.email };
    };
    User.prototype.printUserDetails = function () {
        console.log(this.getDetails());
    };
    return User;
}());
var Admin = /** @class */ (function (_super) {
    __extends(Admin, _super);
    function Admin(name, email, permissions) {
        var _this = _super.call(this, name, email) || this;
        _this.permissions = permissions;
        return _this;
    }
    Admin.prototype.getDetails = function () {
        return { name: this.name, email: this.email, permissions: this.permissions };
    };
    return Admin;
}(User));
var Guest = /** @class */ (function (_super) {
    __extends(Guest, _super);
    function Guest(name, email) {
        return _super.call(this, name, email) || this;
    }
    Guest.prototype.getDetails = function () {
        return { email: this.email, name: this.name };
    };
    return Guest;
}(User));
function printUserDetails(user) {
    console.log(user.getDetails());
}
var user1 = new User("John Doe", "test@gmail.com");
var admin1 = new Admin("Admin User", "test@admin.com", "all");
var guest1 = new Guest("Guest User", "user@gmail.com");
printUserDetails(user1);
printUserDetails(admin1);
printUserDetails(guest1);
