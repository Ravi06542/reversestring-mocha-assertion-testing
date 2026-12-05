const reverseString = require('../reverseString');
const {expect} = require ('chai');

describe('reverseString function',()=>{
    it('should reverse a normal letter', ()=>{
        expect(reverseString('hello')).to.equal('olleh');
    });

    it('should return the same letter',()=>{
        expect(reverseString('a')).to.equal('a');
    });

    it('should return an empty srting when input is empty',()=>{
        expect(reverseString('')).to.equal('');
    });
});