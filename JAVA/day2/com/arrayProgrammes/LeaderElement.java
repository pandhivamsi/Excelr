package com.arrayProgrammes;

public class LeaderElement {

	public static void main(String[] args) {
		 int [] a = {2,3,4,5,7,1};
		 int  b = a[a.length-1];
		 System.out.println(b);
		 for(int i=a.length-2;i>=0;i--) {
			 for(int j=1;j<i;j++) {
				 if(a[i]>b) {
					 b=a[i];
					 System.out.println(b);
				 }
			 }
		 }
				 

	}

}
