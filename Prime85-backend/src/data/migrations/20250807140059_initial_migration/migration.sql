/*
  Warnings:

  - You are about to alter the column `phone_number` on the `users` table. The data in that column could be lost. The data in that column will be cast from `UnsignedInt` to `VarChar(225)`.

*/
-- AlterTable
ALTER TABLE `users` MODIFY `phone_number` VARCHAR(225) NOT NULL;
