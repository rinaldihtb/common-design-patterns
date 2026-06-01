# Design Patterns in TypeScript

A comprehensive collection of 12 design patterns implemented in TypeScript. This repository demonstrates practical implementations of common design patterns used in software development.

## Table of Contents

1. [Singleton Pattern](#1-singleton-pattern)
2. [Builder Pattern](#2-builder-pattern)
3. [Factory Method Pattern](#3-factory-method-pattern)
4. [Abstract Factory Pattern](#4-abstract-factory-pattern)
5. [Prototype Pattern](#5-prototype-pattern)
6. [Object Pool Pattern](#6-object-pool-pattern)
7. [Adapter Pattern](#7-adapter-pattern)
8. [Repository Pattern](#8-repository-pattern)
9. [Facade Pattern](#9-facade-pattern)
10. [Template Method Pattern](#10-template-method-pattern)
11. [Bridge Pattern](#11-bridge-pattern)
12. [Composite Pattern](#12-composite-pattern)

---

## 1. Singleton Pattern

**Location:** `01_singleton/`

**Purpose:** Ensures a class has only one instance and provides a global point of access to it.

**Implementation:**
- **DatabaseHelper.ts** - Implements the singleton pattern to manage a single database connection
  - Static method `getConnection()` returns the same instance
  - Lazy initialization: connection is created only on first access
  - Prevents multiple database connections

```typescript
static getConnection(host: string, username: string, password: string): Connection {
    if (!this.connection) {
        this.connection = new Connection(host, username, password)
    }
    return this.connection
}
```

**Key Files:**
- `Connection.ts` - Represents a database connection with host, username, and password
- `DatabaseHelper.ts` - Singleton manager for database connections
- `OrderService.ts` - Uses the singleton to access database connections

**Use Cases:**
- Database connection management
- Configuration managers
- Logging services

---

## 2. Builder Pattern

**Location:** `02_builder/`

**Purpose:** Separates the construction of a complex object from its representation, allowing step-by-step construction.

**Implementation:**
- **CustomerBuilder.ts** - Builds `Customer` objects with optional properties
  - Fluent interface with chainable setter methods
  - All setters return `this` for method chaining
  - `build()` method creates the final Customer object

```typescript
public build(): Customer {
    return new Customer(
        this.id,
        this.firstname,
        this.lastname,
        this.email,
        this.phone,
        this.address,
        this.age
    );
}
```

**Key Files:**
- `Customer.ts` - Complex object with multiple properties
- `CustomerBuilder.ts` - Builder class for constructing Customer objects
- `App.ts` - Demonstrates building customer objects step by step

**Example Usage:**
```typescript
const customer = new CustomerBuilder()
    .setId(1)
    .setFirstname("John")
    .setLastname("Doe")
    .setEmail("john@example.com")
    .build();
```

**Use Cases:**
- Creating objects with many optional parameters
- Improving code readability
- Immutable object creation

---

## 3. Factory Method Pattern

**Location:** `03_factory_method/`

**Purpose:** Defines an interface for creating objects, but lets subclasses decide which class to instantiate.

**Implementation:**
- **EmployeeFactory.ts** - Static factory methods for creating different employee types
  - `createManager()` - Creates a Manager employee with specific salary
  - `createStaff()` - Creates a Staff employee with specific salary
  - `createEmployee()` - Generic method based on employee type

```typescript
static createManager(name: string): Employee {
    return new Employee(name, "Manager", 10000000);
}

static createStaff(name: string): Employee {
    return new Employee(name, "Staff", 5000000);
}
```

**Key Files:**
- `Employee.ts` - Employee entity with name, title, and salary
- `EmployeeFactory.ts` - Factory for creating employee instances
- `App.ts` - Demonstrates factory method usage

**Use Cases:**
- Creating different product variants
- Encapsulating object creation logic
- Reducing coupling between classes

---

## 4. Abstract Factory Pattern

**Location:** `04_abstract_factory/`

**Purpose:** Provides an interface for creating families of related or dependent objects without specifying their concrete classes.

**Implementation:**
- **GameFactory.ts** - Creates related game objects (Level and Arena)
  - `GameFactoryEasy` - Creates easy level and easy arena
  - `GameFactoryMedium` - Creates medium level and medium arena
  - `GameFactoryHard` - Creates hard level and hard arena

```typescript
export interface GameFactory {
    createLevel(): Level,
    createArena(): Arena,
}

export class GameFactoryEasy implements GameFactory {
    createLevel(): Level {
        return new LevelEasy();
    }
    createArena(): Arena {
        return new ArenaEasy();
    }
}
```

**Key Files:**
- `GameFactory.ts` - Abstract factory interface and implementations
- `Level.ts` - Level hierarchy (interface + Easy, Medium, Hard classes)
- `Arena.ts` - Arena hierarchy (interface + Easy, Medium, Hard classes)
- `Game.ts` - Uses factory to create coherent level and arena pairs
- `App.ts` - Demonstrates factory pattern with different difficulty levels

**Key Difference from Factory Method:**
- Creates families of related objects
- Ensures consistency between created objects
- Level and Arena are always created together

---

## 5. Prototype Pattern

**Location:** `05_prototype/`

**Purpose:** Creates new objects by copying an existing object (prototype) rather than creating from scratch.

**Implementation:**
- **Store.ts** - Implements prototype pattern with clone method
  - Maintains store properties (name, city, country, category)
  - Setter methods return `this` for chaining
  - `clone()` method creates a deep copy

```typescript
clone(): Store {
    return new Store(
        this.name,
        this.city,
        this.country,
        this.category
    );
}
```

**Key Files:**
- `Store.ts` - Entity with cloneable interface
- `App.ts` - Demonstrates object cloning and modification

**Use Cases:**
- Creating copies of objects with default values
- Reducing instantiation overhead for complex objects
- Avoiding dependency on concrete classes

---

## 6. Object Pool Pattern

**Location:** `06_object_pool/`

**Purpose:** Reuses objects that are expensive to create by maintaining a pool of reusable objects.

**Implementation:**
- **DatabaseHelper.ts** - Manages a pool of database connections
  - Static initializer creates 10 connections upfront
  - `getConnection()` retrieves from pool
  - `close()` returns connection to pool

```typescript
static {
    for (let i: number = 0; i < this.pool_slot; i++) {
        const newConnection = new Connection("localhost", 'root', '');
        this.pool.push(newConnection)
    }
}

static getConnection(): Connection {
    if (this.pool.length === 0) {
        throw new Error("Run out of connection")
    }
    const connection: Connection = this.pool[0];
    this.pool.splice(0, 1);
    return connection
}
```

**Key Files:**
- `Connection.ts` - Reusable database connection objects
- `DatabaseHelper.ts` (DatabasePool class) - Pool management
- `OrderService.ts` - Uses pooled connections
- `App.ts` - Demonstrates connection pooling

**Benefits:**
- Reduces object creation overhead
- Better resource management
- Improves performance for expensive objects

---

## 7. Adapter Pattern

**Location:** `07_adapter/`

**Purpose:** Converts the interface of a class into another interface clients expect, letting classes work together that couldn't otherwise.

**Implementation:**
- **BookCatalogAdapter.ts** - Adapts `Book` to `CatalogAdapter` interface
  - Implements `getCatalogTitle()` by converting Book properties
  - Bridges incompatible interfaces

```typescript
export class BookCatalogAdapter implements CatalogAdapter {
    private book: Book;

    constructor(book: Book) {
        this.book = book
    }
    
    getCatalogTitle(): string {
        return `Book ${this.book.getTitle()} by ${this.book.getAuthor()}`
    }
}
```

**Key Files:**
- `Book.ts` / `Screencast.ts` - Original classes with different interfaces
- `CatalogAdapter.ts` - Target interface
- `BookCatalogAdapter.ts` / `ScreencastCatalogAdapter.ts` - Adapters
- `AdapterApp.ts` - Demonstrates unified interface usage

**Use Cases:**
- Integrating legacy code with new systems
- Working with third-party libraries
- Creating uniform interfaces for different sources

---

## 8. Repository Pattern

**Location:** `08_repository/`

**Purpose:** Abstracts data access logic and provides a collection-like interface for accessing domain objects.

**Implementation:**
- **ProductRepository.ts** - Encapsulates data access operations
  - `insert()` - Add new product
  - `update()` - Modify existing product
  - `delete()` - Remove product
  - `getList()` - Retrieve products
  - Uses Object Pool pattern for database connections

```typescript
export class ProductRepository {
    insert(product: Product): void {
        DatabasePool.getConnection().sql("Insert ...");
        console.log(`Inserted product ${product.getId()}`)
    }

    update(product: Product): void {
        DatabasePool.getConnection().sql("Update ...");
        console.log(`Updated product ${product.getId()}`)
    }
}
```

**Key Files:**
- `Product.ts` - Domain object
- `ProductRepository.ts` - Data access abstraction
- `App.ts` - Demonstrates repository usage

**Benefits:**
- Separates business logic from data access logic
- Makes unit testing easier (can mock repository)
- Centralizes database queries
- Integrates with Object Pool pattern for connection management

---

## 9. Facade Pattern

**Location:** `09_facade/`

**Purpose:** Provides a unified, simplified interface to a set of interfaces in a subsystem.

**Implementation:**
- **CustomerFacade.ts** - Simplifies customer-related operations
  - `save()` saves customer and their addresses in one call
  - Hides repository complexity
  
- **AccountFacade.ts** - Simplifies account transfer operations
  - `transfer()` handles balance updates and persistence
  - Manages related operations transparently

```typescript
const customerFacade = CustomerFacade.save(customer1)

// Instead of:
// customerRepository.insert(customer1)
// addressRepository.insert(address1)
// addressRepository.insert(address2)
```

**Key Files:**
- `entities/` - Domain objects (Customer, Address, Account)
- `repositories/` - Data access layers
- `facade/` - Facade classes (CustomerFacade, AccountFacade)
- `App.ts` - Demonstrates simplified interface usage

**Benefits:**
- Simplifies complex subsystems
- Reduces client coupling
- Provides clear entry points
- Hides implementation details

---

## 10. Template Method Pattern

**Location:** `10_template_method/`

**Purpose:** Defines the skeleton of an algorithm in a base class, letting subclasses override specific steps.

**Implementation:**
- **BlockTemplate.ts** - Abstract class defining algorithm structure
  - `start()` - Template method with fixed algorithm
  - Calls abstract methods for customizable parts
  - Subclasses override `getHeight()`, `getWidth()`, `getCharacter()`, etc.

```typescript
export abstract class BlockTemplate {
    start(): void {
        for (let i = 0; i < this.getHeight(); i++) {
            let text = ""
            for (let j = 0; j < this.getWidth(); j++) {
                text += this.getCharacter();
            }
            console.info(`${text}\r`);
        }
    }

    abstract getTitle(): string;
    abstract getCharacter(): string;
}
```

**Key Files:**
- `BlockTemplate.ts` - Abstract template with skeleton algorithm
- `BlockGame.ts` / `BlockGame2.ts` / `BlockGame3.ts` - Concrete implementations
- `App.ts` - Demonstrates different block rendering

**Use Cases:**
- Defining common algorithm steps
- Enforcing algorithm structure in subclasses
- Reducing code duplication

---

## 11. Bridge Pattern

**Location:** `11_bridge/`

**Purpose:** Decouples an abstraction from its implementation so they can vary independently.

**Implementation:**
- **Animal.ts** - Abstract animal interface
  - Defines animal contracts
  - Separates abstraction from implementation

- **TerrestrialAnimal.ts** / **AquaticAnimal.ts** - Abstract implementations
  - Provide partial implementation based on type
  - `isAquatic()` and `isTerrestrial()` differ

- **Concrete Classes** (Dog, Cat, Dolphin, Shark)
  - Extend appropriate abstract animal type
  - Implement remaining details

```typescript
export abstract class TerrestrialAnimal implements Animal {
    abstract getName(): string

    isAquatic(): boolean {
        return false
    }

    isTerrestrial(): boolean {
        return true
    }

    abstract getFeet() : number
}
```

**Key Files:**
- `Animal.ts` - Core abstraction interface
- `TerrestrialAnimal.ts` / `AquaticAnimal.ts` - Refined abstractions
- `Dog.ts` / `Cat.ts` / `Dolphin.ts` / `Shark.ts` - Concrete implementations
- `App.ts` - Demonstrates animal hierarchy

**Difference from Adapter:**
- Adapter: Makes incompatible things work together
- Bridge: Decouples abstraction from implementation

---

## 12. Composite Pattern

**Location:** `12_composite/`

**Purpose:** Composes objects into tree structures to represent part-whole hierarchies, letting clients treat individual objects and compositions uniformly.

**Implementation:**
- **Category.ts** - Leaf node representing a single category
  - Basic properties and getters/setters
  
- **CompositeCategory.ts** - Composite node containing other categories
  - Extends Category
  - Holds array of Category objects (can be leaf or composite)
  - Supports tree structure with unlimited nesting

```typescript
export class CompositeCategory extends Category {
    private categories: Array<Category> = new Array<Category>

    constructor(name: string, categories: Array<Category>) {
        super(name)
        this.categories = categories
    }

    getCategories(): Array<Category> {
        return this.categories;
    }
}
```

**Key Files:**
- `Category.ts` - Base class (leaf/component)
- `CompositeCategory.ts` - Composite class that holds categories
- `App.ts` - Demonstrates tree structure creation

**Use Cases:**
- File systems (folders containing files and folders)
- Organization hierarchies
- UI components with nested children
- Menu systems with submenus

**Key Benefit:**
- Clients can treat individual objects and compositions uniformly
- No special case logic needed for leaf vs. composite

---

## Getting Started

### Prerequisites
- Node.js 22+ (No need npm install)
- Node.js < 22 (Need to npm install)
- npm

### Installation
```bash
npm install
npm install --save-dev typescript tsx
```

### Running Examples
Each pattern folder contains an `App.ts` file demonstrating its usage:

```bash
# Using tsx (TypeScript executor)
npx tsx 01_singleton/App.ts
npx tsx 02_builder/App.ts
npx tsx 03_factory_method/App.ts
# ... and so on
```

---

## Pattern Classification

### Creational Patterns
These patterns deal with object creation mechanisms:
- **Singleton** - Single instance
- **Builder** - Complex object construction
- **Factory Method** - Subclass-based object creation
- **Abstract Factory** - Family of related objects
- **Prototype** - Object cloning

### Structural Patterns
These patterns deal with object composition and relationships:
- **Object Pool** - Reusing expensive objects
- **Adapter** - Making incompatible interfaces compatible
- **Repository** - Data access abstraction
- **Facade** - Simplified complex subsystem interface
- **Bridge** - Decoupling abstraction from implementation
- **Composite** - Tree structures with uniform interface

### Behavioral Patterns
These patterns deal with object collaboration and responsibility:
- **Template Method** - Algorithm skeleton in base class

---

## Summary

This repository demonstrates 12 essential design patterns with practical implementations. Each pattern solves specific problems and improves code maintainability, scalability, and reusability. Understanding these patterns helps in:

- Writing cleaner, more maintainable code
- Solving common design problems
- Improving communication with other developers
- Building scalable architectures

For more information on design patterns, refer to:
- [Refactoring Guru - Design Patterns](https://refactoring.guru/design-patterns)
- Gang of Four (GoF) Design Patterns Book
- TypeScript Official Documentation


Thanks for anyone who taught me this.
