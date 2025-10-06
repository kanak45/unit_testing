const functions = require('./functions');

test('Adds 2 + 2 to equal 4', ()=> {
    expect(functions.add(2, 2)).toBe(4)
});

test('Adds 2 + 2 to NOT equal 5', ()=> {
    expect(functions.add(2, 2)).not.toBe(5)
});

// CHECK FOR TRUTHY AND FALSY VALUES
// toBeNull matches only null
//toBeUndefined matches only undefined
//toBeDefined is the opposite of toBeUndefined
// toBeTruthy matches anything that an if statement treats as true
//toBeFalsy matches anything that an if statement treats as false

//toBeNull
test('Should be null', ()=> {
    expect(functions.isNull()).toBeNull();
});

//toBeFalsy
test('Should be falsy', ()=> {
    expect(functions.checkValue()).toBeFalsy();
});

//toEqual
test('User should be Brar Traversy object', ()=> {
    expect(functions.createUser()).toEqual({
        firstName: 'Brad',
        lastName: 'Traversy'
    });
});

// Less than and greater
test ('should be under 1600', () => {
    const load1 = 800;
    const load2 = 800;
    expect(load1 + load2).toBeLessThanOrEqual(1600)
});

// Regex
test('There is no I in item',()=> {
    expect('team').not.toMatch(/I/);
});

//arrays
test('Admin should be in usernames', () => {
    usernames = ['john', 'karen', 'admin'];
    expect(usernames).toContain('admin');
})

//working with async data

//Promise
test ('user fetched name should be Leanne Graham', ()=> {
    expect.assertions(1);
    return functions.fetchUser()
    .then(data => {
        expect(data.name).toEqual('Leanne Graham')
    });
});

    // Async Await
   test ('user fetched name should be Leanne Graham', async ()=> {
    expect.assertions(1);
    const data = await functions.fetchUser();
    expect(data.name).toEqual('Leanne Graham')
    });
