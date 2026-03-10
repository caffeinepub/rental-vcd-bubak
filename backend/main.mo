import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import ExternalBlob "blob-storage/Storage";

actor {
  module VCD {
    public type Category = { #action; #drama; #komedi; #horor; #keluarga; #other };
    public type Status = { #tersedia; #dipinjam; #dijual };

    public type VCD = {
      id : Text;
      title : Text;
      description : Text;
      category : Category;
      rentalPrice : Nat;
      purchasePrice : Nat;
      status : Status;
      coverImage : ExternalBlob.ExternalBlob;
      demoVideo : ExternalBlob.ExternalBlob;
    };

    public func compare(a : VCD, b : VCD) : Order.Order {
      Text.compare(a.title, b.title);
    };
  };

  module Transaction {
    public type Type = { #rental; #purchase };
    public type PaymentMethod = { #cash; #ewallet };
    public type Status = { #ongoing; #completed };

    public type Transaction = {
      id : Text;
      vcdId : Text;
      user : Principal;
      transactionType : Type;
      paymentMethod : PaymentMethod;
      price : Nat;
      dueDate : ?Time.Time;
      returnDate : ?Time.Time;
      status : Status;
    };

    public func compare(a : Transaction, b : Transaction) : Order.Order {
      Text.compare(a.id, b.id);
    };
  };

  let vcdCatalog = Map.empty<Text, VCD.VCD>();
  let transactions = Map.empty<Text, Transaction.Transaction>();

  public shared ({ caller }) func addVCD(title : Text, description : Text, category : VCD.Category, rentalPrice : Nat, purchasePrice : Nat, coverImage : ExternalBlob.ExternalBlob, demoVideo : ExternalBlob.ExternalBlob) : async Text {
    let id = "VCD-" # title;
    let vcd : VCD.VCD = {
      id;
      title;
      description;
      category;
      rentalPrice;
      purchasePrice;
      status = #tersedia;
      coverImage;
      demoVideo;
    };
    vcdCatalog.add(id, vcd);
    id;
  };

  public query ({ caller }) func getVCD(id : Text) : async VCD.VCD {
    switch (vcdCatalog.get(id)) {
      case (null) { Runtime.trap("VCD tidak ditemukan") };
      case (?vcd) { vcd };
    };
  };

  public query ({ caller }) func getAllVCDs() : async [VCD.VCD] {
    vcdCatalog.values().toArray().sort();
  };

  public query ({ caller }) func getVCDsByCategory(category : VCD.Category) : async [VCD.VCD] {
    vcdCatalog.values().toArray().filter(func(vcd) { vcd.category == category });
  };

  public shared ({ caller }) func rentVCD(vcdId : Text, paymentMethod : Transaction.PaymentMethod) : async Text {
    let vcd = switch (vcdCatalog.get(vcdId)) {
      case (null) { Runtime.trap("VCD tidak ditemukan") };
      case (?vcd) { vcd };
    };

    if (vcd.status != #tersedia) {
      Runtime.trap("VCD tidak tersedia untuk disewa");
    };

    let transactionId = "TRANS-" # vcdId;
    let transaction : Transaction.Transaction = {
      id = transactionId;
      vcdId;
      user = caller;
      transactionType = #rental;
      paymentMethod;
      price = vcd.rentalPrice;
      dueDate = ?(Time.now() + (3 * 24 * 3600 * 1000000000));
      returnDate = null;
      status = #ongoing;
    };

    transactions.add(transactionId, transaction);
    vcdCatalog.add(vcdId, { vcd with status = #dipinjam });
    transactionId;
  };

  public shared ({ caller }) func returnVCD(transactionId : Text) : async () {
    let transaction = switch (transactions.get(transactionId)) {
      case (null) { Runtime.trap("Transaksi tidak ditemukan") };
      case (?t) { t };
    };

    if (transaction.status != #ongoing) {
      Runtime.trap("Transaksi sudah selesai atau tidak valid");
    };

    let vcd = switch (vcdCatalog.get(transaction.vcdId)) {
      case (null) { Runtime.trap("VCD tidak ditemukan") };
      case (?vcd) { vcd };
    };

    let updatedTransaction = { transaction with returnDate = ?Time.now(); status = #completed };
    let updatedVCD = { vcd with status = #tersedia };

    transactions.add(transactionId, updatedTransaction);
    vcdCatalog.add(transaction.vcdId, updatedVCD);
  };

  public shared ({ caller }) func purchaseVCD(vcdId : Text, paymentMethod : Transaction.PaymentMethod) : async Text {
    let vcd = switch (vcdCatalog.get(vcdId)) {
      case (null) { Runtime.trap("VCD tidak ditemukan") };
      case (?vcd) { vcd };
    };

    if (vcd.status != #tersedia) {
      Runtime.trap("VCD tidak tersedia untuk dibeli");
    };

    let transactionId = "TRANS-" # vcdId;
    let transaction : Transaction.Transaction = {
      id = transactionId;
      vcdId;
      user = caller;
      transactionType = #purchase;
      paymentMethod;
      price = vcd.purchasePrice;
      dueDate = null;
      returnDate = null;
      status = #completed;
    };

    transactions.add(transactionId, transaction);
    vcdCatalog.add(vcdId, { vcd with status = #dijual });
    transactionId;
  };

  public query ({ caller }) func getTransaction(transactionId : Text) : async Transaction.Transaction {
    switch (transactions.get(transactionId)) {
      case (null) { Runtime.trap("Transaksi tidak ditemukan") };
      case (?transaction) { transaction };
    };
  };

  public query ({ caller }) func getAllTransactions() : async [Transaction.Transaction] {
    transactions.values().toArray().sort();
  };
};
