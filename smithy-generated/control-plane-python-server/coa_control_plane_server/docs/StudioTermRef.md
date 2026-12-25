# StudioTermRef

A term named by another term (a parent, child, domain or range), with its label. The draft can name a term it does not declare, such as a parent from a reference ontology (FIBO) or an XSD datatype.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**iri** | **str** | Term IRI. | 
**label** | **str** | Term label (the IRI&#39;s tail when the draft does not declare the term). | 
**declared** | **bool** | True when the draft declares the term as a class or property, so &#x60;GetStudioTerm&#x60; can open it; false for an external term, which answers 404 &#x60;TermNotFound&#x60;. | 

## Example

```python
from coa_control_plane_server.models.studio_term_ref import StudioTermRef

# TODO update the JSON string below
json = "{}"
# create an instance of StudioTermRef from a JSON string
studio_term_ref_instance = StudioTermRef.from_json(json)
# print the JSON string representation of the object
print(StudioTermRef.to_json())

# convert the object into a dict
studio_term_ref_dict = studio_term_ref_instance.to_dict()
# create an instance of StudioTermRef from a dict
studio_term_ref_from_dict = StudioTermRef.from_dict(studio_term_ref_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


