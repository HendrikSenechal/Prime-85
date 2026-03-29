/*
  Warnings:

  - You are about to drop the column `password` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `users` table. All the data in the column will be lost.
  - You are about to alter the column `phone_number` on the `users` table. The data in that column could be lost. The data in that column will be cast from `VarChar(225)` to `UnsignedInt`.
  - You are about to alter the column `rate` on the `users` table. The data in that column could be lost. The data in that column will be cast from `VarChar(225)` to `UnsignedInt`.
  - A unique constraint covering the columns `[email]` on the table `clients` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[phone_number]` on the table `clients` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[vat_number]` on the table `clients` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name]` on the table `commissions` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[email]` on the table `users` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[phone_number]` on the table `users` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `password_hash` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `roles` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `users` DROP COLUMN `password`,
    DROP COLUMN `role`,
    ADD COLUMN `password_hash` VARCHAR(225) NOT NULL,
    ADD COLUMN `roles` JSON NOT NULL,
    MODIFY `phone_number` INTEGER UNSIGNED NOT NULL,
    MODIFY `rate` INTEGER UNSIGNED NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `idx_client_email_unique` ON `clients`(`email`);

-- CreateIndex
CREATE UNIQUE INDEX `idx_client_phone_number_unique` ON `clients`(`phone_number`);

-- CreateIndex
CREATE UNIQUE INDEX `idx_client_vat_number_unique` ON `clients`(`vat_number`);

-- CreateIndex
CREATE UNIQUE INDEX `idx_comission_name_unique` ON `commissions`(`name`);

-- CreateIndex
CREATE UNIQUE INDEX `idx_user_email_unique` ON `users`(`email`);

-- CreateIndex
CREATE UNIQUE INDEX `idx_user_phone_number_unique` ON `users`(`phone_number`);
