import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Transaction {
    id: string;
    status: Status__1;
    paymentMethod: PaymentMethod;
    transactionType: Type;
    vcdId: string;
    user: Principal;
    dueDate?: Time;
    price: bigint;
    returnDate?: Time;
}
export type Time = bigint;
export interface VCD {
    id: string;
    status: Status;
    title: string;
    purchasePrice: bigint;
    rentalPrice: bigint;
    description: string;
    coverImage: ExternalBlob;
    category: Category;
    demoVideo: ExternalBlob;
}
export enum Category {
    action = "action",
    keluarga = "keluarga",
    horor = "horor",
    other = "other",
    drama = "drama",
    komedi = "komedi"
}
export enum PaymentMethod {
    ewallet = "ewallet",
    cash = "cash"
}
export enum Status {
    tersedia = "tersedia",
    dijual = "dijual",
    dipinjam = "dipinjam"
}
export enum Status__1 {
    completed = "completed",
    ongoing = "ongoing"
}
export enum Type {
    rental = "rental",
    purchase = "purchase"
}
export interface backendInterface {
    addVCD(title: string, description: string, category: Category, rentalPrice: bigint, purchasePrice: bigint, coverImage: ExternalBlob, demoVideo: ExternalBlob): Promise<string>;
    getAllTransactions(): Promise<Array<Transaction>>;
    getAllVCDs(): Promise<Array<VCD>>;
    getTransaction(transactionId: string): Promise<Transaction>;
    getVCD(id: string): Promise<VCD>;
    getVCDsByCategory(category: Category): Promise<Array<VCD>>;
    purchaseVCD(vcdId: string, paymentMethod: PaymentMethod): Promise<string>;
    rentVCD(vcdId: string, paymentMethod: PaymentMethod): Promise<string>;
    returnVCD(transactionId: string): Promise<void>;
}
