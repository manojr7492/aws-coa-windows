# StudioTermProperty

A property that uses a class as its domain (outgoing) or range (incoming).

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**iri** | **str** | Property IRI. | 
**label** | **str** | Property label. | 
**kind** | [**StudioTermKind**](StudioTermKind.md) |  | 
**direction** | **str** | &#x60;outgoing&#x60; (the class is the domain) or &#x60;incoming&#x60; (the class is the range). | 
**other** | **str** | The other end: the range of an outgoing property, the domain of an incoming one. | [optional] 
**other_label** | **str** | Label of the other end. | [optional] 
**other_declared** | **bool** | True when the draft declares the other end as a class or property (always false without one), so &#x60;GetStudioTerm&#x60; can open it; false for an external term such as an XSD datatype. | 

## Example

```python
from coa_control_plane_server.models.studio_term_property import StudioTermProperty

# TODO update the JSON string below
json = "{}"
# create an instance of StudioTermProperty from a JSON string
studio_term_property_instance = StudioTermProperty.from_json(json)
# print the JSON string representation of the object
print(StudioTermProperty.to_json())

# convert the object into a dict
studio_term_property_dict = studio_term_property_instance.to_dict()
# create an instance of StudioTermProperty from a dict
studio_term_property_from_dict = StudioTermProperty.from_dict(studio_term_property_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


