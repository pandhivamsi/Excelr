package com.arrayProgrammes;

import java.util.Arrays;

public class Demo {

	public static void main(String[] args) {
		int [] a = {10,20,30,40};
		System.out.println(a[0]);
		System.out.println(a[1]);
		System.out.println(a[a.length-1]);
		System.out.println("======Add 1st and Last========");
		System.out.println(a[0] + a[a.length-1]);
		
		System.out.println("======swap======");
		int temp = a[3];
		a[3] = a[0];
		a[0] = temp;
		System.out.println(Arrays.toString(a));

	}

}
