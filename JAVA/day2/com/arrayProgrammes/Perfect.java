package com.arrayProgrammes;

public class Perfect {
	public static void main(String[] args) {
		int []a = {1,2,3,4,28,5,6};
		for(int i=0;i<a.length;i++) {
			int sum =0 ;
			for(int j=1;j<a[i];j++) {
				if(a[i]%j ==0) {
					sum +=j;
				}
			}
			System.out.println(sum == a[i] ? a[i] + " is a perfect number" : a[i] + " not a perfect number");
		}
	}
}
