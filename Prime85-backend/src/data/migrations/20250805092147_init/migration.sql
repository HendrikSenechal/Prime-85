-- CreateTable
CREATE TABLE `shoots` (
    `id` INTEGER UNSIGNED NOT NULL AUTO_INCREMENT,
    `start` DATETIME(0) NOT NULL,
    `end` DATETIME(0) NOT NULL,
    `details` VARCHAR(225) NOT NULL,
    `status` VARCHAR(225) NOT NULL,
    `commission_id` INTEGER UNSIGNED NOT NULL,
    `user_id` INTEGER UNSIGNED NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `commissions` (
    `id` INTEGER UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(225) NOT NULL,
    `description` VARCHAR(225) NOT NULL,
    `type` VARCHAR(225) NOT NULL,
    `location` VARCHAR(225) NOT NULL,
    `client_id` INTEGER UNSIGNED NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `users` (
    `id` INTEGER UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(225) NOT NULL,
    `email` VARCHAR(225) NOT NULL,
    `password` VARCHAR(225) NOT NULL,
    `phone_number` VARCHAR(225) NOT NULL,
    `role` VARCHAR(225) NOT NULL,
    `rate` VARCHAR(225) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `clients` (
    `id` INTEGER UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(225) NOT NULL,
    `email` VARCHAR(225) NOT NULL,
    `phone_number` VARCHAR(225) NOT NULL,
    `address` VARCHAR(225) NOT NULL,
    `vat_number` VARCHAR(225) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `shoots` ADD CONSTRAINT `fk_shoot_commission` FOREIGN KEY (`commission_id`) REFERENCES `commissions`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `shoots` ADD CONSTRAINT `fk_shoot_user` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `commissions` ADD CONSTRAINT `fk_commission_client` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION;
