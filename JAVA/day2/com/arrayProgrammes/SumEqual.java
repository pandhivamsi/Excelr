package com.arrayProgrammes;

import java.util.Arrays;

public class SumEqual {

	public static void main(String[] args) {

		int a[] = { 6, 3, 9, 1, 2, 8,4,5 };
		String s = "Vamsi";
		 String s2[] = s.split("");
		 System.out.println(Arrays.toString(s2));

		for (int i = 0; i < a.length; i++) {
			for (int j = i + 1; j < a.length; j++) {
				if (a[i]+a[j] == 10) {
					System.out.println("number are: "+a[i] +" " +a[j]);
				}
			}
		}

	}

}
